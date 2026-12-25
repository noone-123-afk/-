import { ALL_ASSESSMENT_CHAPTERS } from '../data/chapters.ts';
import type { Language, LikertValue, UserState } from '../types/platform.ts';

const CODEC_PREFIX = 'v1.';
const MAX_CODE_LENGTH = 8192;
const MAX_EXTRA_KEYS = 60;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const CANONICAL_QUESTION_IDS: string[] = (() => {
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const ch of ALL_ASSESSMENT_CHAPTERS) {
    for (const q of ch.questions) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        ids.push(q.id);
      }
    }
  }
  return ids;
})();

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

function base64UrlToBytes(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9\-_]+$/.test(input)) return null;
  const padded = input
    .replaceAll('-', '+')
    .replaceAll('_', '/')
    .padEnd(Math.ceil(input.length / 4) * 4, '=');
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export interface CompactOrderLinkInput {
  language: Language;
  fullName: string;
  customPhrase?: string;
  deliveryMethod: 'whatsapp' | 'email';
  contactInfo: string;
  bookStartDate: string;
  answers: Record<string, LikertValue>;
}

interface CompactOrderLinkWire {
  l: 'a' | 'e';
  n: string;
  p?: string;
  m: 'w' | 'e';
  c: string;
  d: string;
  a: string;
  x?: Record<string, LikertValue>;
}

function encodeAnswers(answers: Record<string, LikertValue>): {
  packed: string;
  extra: Record<string, LikertValue>;
} {
  const chars: string[] = [];
  const usedIds = new Set<string>();
  for (const id of CANONICAL_QUESTION_IDS) {
    const v = answers[id];
    if (v !== undefined) usedIds.add(id);
    if (v === 'skip') chars.push('s');
    else if (v === 1 || v === 2 || v === 3 || v === 4 || v === 5) chars.push(String(v));
    else chars.push('0');
  }
  const packed = chars.join('').replace(/0+$/, '');

  const extra: Record<string, LikertValue> = {};
  let extraCount = 0;
  for (const [k, v] of Object.entries(answers)) {
    if (extraCount >= MAX_EXTRA_KEYS) break;
    if (
      usedIds.has(k) ||
      k.length > 40 ||
      k === '__proto__' ||
      k === 'constructor' ||
      k === 'prototype'
    ) {
      continue;
    }
    if (v === 'skip' || v === 1 || v === 2 || v === 3 || v === 4 || v === 5) {
      extra[k] = v;
      extraCount += 1;
    }
  }
  return { packed, extra };
}

function decodeAnswers(
  packed: string,
  extra: unknown,
): Record<string, LikertValue> {
  const out: Record<string, LikertValue> = {};
  const maxLen = Math.min(packed.length, CANONICAL_QUESTION_IDS.length);
  for (let i = 0; i < maxLen; i += 1) {
    const ch = packed[i];
    const id = CANONICAL_QUESTION_IDS[i];
    if (ch === 's') out[id] = 'skip';
    else if (ch === '1') out[id] = 1;
    else if (ch === '2') out[id] = 2;
    else if (ch === '3') out[id] = 3;
    else if (ch === '4') out[id] = 4;
    else if (ch === '5') out[id] = 5;
  }

  let extraCount = 0;
  if (extra && typeof extra === 'object' && !Array.isArray(extra)) {
    for (const [k, v] of Object.entries(extra as Record<string, unknown>)) {
      if (extraCount >= MAX_EXTRA_KEYS) break;
      if (
        k.length > 40 ||
        k === '__proto__' ||
        k === 'constructor' ||
        k === 'prototype'
      ) {
        continue;
      }
      if (v === 'skip' || v === 1 || v === 2 || v === 3 || v === 4 || v === 5) {
        out[k] = v;
        extraCount += 1;
      }
    }
  }
  return out;
}

/**
 * Encodes the customer's cover metadata and scored answers into a compact
 * URL-safe token so the owner receives the reconstructible book directly via
 * WhatsApp even when email delivery is unconfigured. Free-text reflection
 * notes are intentionally excluded from the URL payload.
 */
export function encodeOrderLinkCode(input: CompactOrderLinkInput): string {
  const { packed, extra } = encodeAnswers(input.answers);
  const wire: CompactOrderLinkWire = {
    l: input.language === 'en' ? 'e' : 'a',
    n: input.fullName.trim().slice(0, 120),
    m: input.deliveryMethod === 'email' ? 'e' : 'w',
    c: input.contactInfo.trim().slice(0, 140),
    d: ISO_DATE_REGEX.test(input.bookStartDate)
      ? input.bookStartDate
      : new Date().toISOString().slice(0, 10),
    a: packed,
  };
  const phrase = input.customPhrase?.trim().slice(0, 200);
  if (phrase) wire.p = phrase;
  if (Object.keys(extra).length > 0) wire.x = extra;

  const jsonBytes = new TextEncoder().encode(JSON.stringify(wire));
  return `${CODEC_PREFIX}${bytesToBase64Url(jsonBytes)}`;
}

export function decodeOrderLinkCode(rawCode: string): UserState | null {
  const trimmed = rawCode.trim();
  if (!trimmed.startsWith(CODEC_PREFIX) || trimmed.length > MAX_CODE_LENGTH) {
    return null;
  }
  const body = trimmed.slice(CODEC_PREFIX.length);
  const bytes = base64UrlToBytes(body);
  if (!bytes) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null;
  }
  const obj = parsed as Partial<CompactOrderLinkWire>;
  const fullName = typeof obj.n === 'string' ? obj.n.trim().slice(0, 120) : '';
  const contactInfo = typeof obj.c === 'string' ? obj.c.trim().slice(0, 140) : '';
  if (!contactInfo) return null;

  const language: Language = obj.l === 'e' ? 'en' : 'ar';
  const deliveryMethod: 'whatsapp' | 'email' = obj.m === 'e' ? 'email' : 'whatsapp';
  const customPhrase = typeof obj.p === 'string' ? obj.p.trim().slice(0, 240) : '';
  const bookStartDate =
    typeof obj.d === 'string' && ISO_DATE_REGEX.test(obj.d)
      ? obj.d
      : new Date().toISOString().slice(0, 10);
  const packed = typeof obj.a === 'string' ? obj.a.slice(0, 500) : '';
  const answers = decodeAnswers(packed, obj.x);

  return {
    language,
    fullName,
    customPhrase,
    deliveryMethod,
    contactInfo,
    answers,
    notes: {},
    completedChapters: [],
    bookStartDate,
  };
}

export function buildOwnerOrderLink(origin: string, code: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}/#owner?order=${encodeURIComponent(code)}`;
}

export function readOrderCodeFromHash(hash: string): string | null {
  const qIndex = hash.indexOf('?');
  if (qIndex === -1) return null;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  const code = params.get('order');
  return code && code.trim().length > 0 ? code.trim() : null;
}
