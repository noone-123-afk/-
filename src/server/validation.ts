export const ALLOWED_ORIGIN = 'https://noone-123-afk.github.io';
export const EXPECTED_TURNSTILE_HOSTNAME = 'noone-123-afk.github.io';
export const RECIPIENT_EMAIL = 'one497303@gmail.com';
export const SERVICE_NAME = 'Discover Yourself Mailer';

export const DEFAULT_MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MiB
export const HARD_MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MiB ceiling
const MIN_PDF_BYTES = 32;
const MAX_TURNSTILE_TOKEN_LEN = 2048;
const MAX_NAME_LEN = 120;
const MAX_REQUEST_ID_LEN = 100;
const MAX_LANGUAGE_LEN = 35;

const PDF_DATA_URI_PREFIX = 'data:application/pdf;base64,';
const BASE64_REGEX = /^[A-Za-z0-9+/]*={0,2}$/;
const PDF_HEADER_REGEX = /^%PDF-[12]\.[0-9]/;
const REQUEST_ID_REGEX = /^[A-Za-z0-9._:-]+$/;
const LANGUAGE_TAG_REGEX = /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/;

export interface ValidatedBookRequest {
  consent: true;
  turnstileToken: string;
  pdfBase64: string;
  pdfByteLength: number;
  name: string;
  requestId: string;
  language: string;
}

export type ValidationResult =
  | { ok: true; data: ValidatedBookRequest }
  | { ok: false; status: 400 | 413; error: string };

export function resolveMaxPdfBytes(envValue: string | undefined): number {
  if (!envValue || !envValue.trim()) {
    return DEFAULT_MAX_PDF_BYTES;
  }
  const parsed = Number.parseInt(envValue.trim(), 10);
  if (!Number.isFinite(parsed) || parsed < 1024) {
    return DEFAULT_MAX_PDF_BYTES;
  }
  return Math.min(parsed, HARD_MAX_PDF_BYTES);
}

export function maxJsonBodyBytesForPdf(maxPdfBytes: number): number {
  // Base64 expands binary by 4/3; add headroom for data URI prefix and JSON metadata.
  return Math.ceil(maxPdfBytes / 3) * 4 + 32 * 1024;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function sanitizeHeaderText(input: string): string {
  return input.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim();
}

export function resolveRecipientEmail(envEmail?: string): string {
  const cleaned = sanitizeHeaderText(envEmail ?? '');
  if (cleaned && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
    return cleaned;
  }
  return RECIPIENT_EMAIL;
}

export function buildSafePdfFilename(requestId: string): string {
  const safeId = requestId
    .replace(/[^A-Za-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  return safeId
    ? `discover-yourself-${safeId}.pdf`
    : 'discover-yourself-book.pdf';
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function extractStrictPdfBase64(raw: string): string | null {
  let candidate = raw.trim();
  if (candidate.startsWith('data:')) {
    const lowerPrefix = candidate.slice(0, PDF_DATA_URI_PREFIX.length).toLowerCase();
    if (lowerPrefix !== PDF_DATA_URI_PREFIX) {
      return null;
    }
    candidate = candidate.slice(PDF_DATA_URI_PREFIX.length);
  }
  // Reject whitespace/control chars inside base64 payload.
  if (candidate.length === 0 || candidate.length % 4 !== 0) {
    return null;
  }
  if (!BASE64_REGEX.test(candidate)) {
    return null;
  }
  return candidate;
}

export function validateSendBookPayload(
  body: unknown,
  maxPdfBytes: number,
): ValidationResult {
  if (!isPlainObject(body)) {
    return { ok: false, status: 400, error: 'Request body must be a JSON object.' };
  }

  // Enforce explicit boolean consent.
  if (body.consent !== true) {
    return { ok: false, status: 400, error: 'Explicit consent is required.' };
  }

  // Validate Turnstile token.
  if (typeof body.turnstileToken !== 'string') {
    return { ok: false, status: 400, error: 'Verification token is required.' };
  }
  const turnstileToken = body.turnstileToken.trim();
  if (
    turnstileToken.length === 0 ||
    turnstileToken.length > MAX_TURNSTILE_TOKEN_LEN ||
    CONTROL_CHARS_REGEX.test(turnstileToken) ||
    /\s/.test(turnstileToken)
  ) {
    return { ok: false, status: 400, error: 'Invalid verification token.' };
  }

  // Validate name.
  if (typeof body.name !== 'string') {
    return { ok: false, status: 400, error: 'Name is required.' };
  }
  const name = body.name.trim();
  if (
    name.length === 0 ||
    name.length > MAX_NAME_LEN ||
    CONTROL_CHARS_REGEX.test(name)
  ) {
    return { ok: false, status: 400, error: 'Invalid name.' };
  }

  // Validate requestId.
  if (typeof body.requestId !== 'string') {
    return { ok: false, status: 400, error: 'Request ID is required.' };
  }
  const requestId = body.requestId.trim();
  if (
    requestId.length === 0 ||
    requestId.length > MAX_REQUEST_ID_LEN ||
    !REQUEST_ID_REGEX.test(requestId)
  ) {
    return { ok: false, status: 400, error: 'Invalid request ID.' };
  }

  // Validate language tag.
  if (typeof body.language !== 'string') {
    return { ok: false, status: 400, error: 'Language is required.' };
  }
  const language = body.language.trim();
  if (
    language.length < 2 ||
    language.length > MAX_LANGUAGE_LEN ||
    !LANGUAGE_TAG_REGEX.test(language)
  ) {
    return { ok: false, status: 400, error: 'Invalid language.' };
  }

  // Validate base64 PDF payload, size ceiling, and PDF magic bytes/EOF marker.
  if (typeof body.pdfBase64 !== 'string') {
    return { ok: false, status: 400, error: 'PDF payload is required.' };
  }
  const maxBase64Len = Math.ceil(maxPdfBytes / 3) * 4;
  if (body.pdfBase64.length > maxBase64Len + PDF_DATA_URI_PREFIX.length + 16) {
    return { ok: false, status: 413, error: 'PDF exceeds the maximum allowed size.' };
  }

  const cleanBase64 = extractStrictPdfBase64(body.pdfBase64);
  if (!cleanBase64) {
    return {
      ok: false,
      status: 400,
      error:
        'Invalid base64 PDF payload. Ensure a valid application/pdf data URI or raw base64 string.',
    };
  }
  if (cleanBase64.length > maxBase64Len) {
    return { ok: false, status: 413, error: 'PDF exceeds the maximum allowed size.' };
  }

  const decoded = Buffer.from(cleanBase64, 'base64');
  if (decoded.length < MIN_PDF_BYTES) {
    return { ok: false, status: 400, error: 'Invalid PDF file.' };
  }
  if (decoded.length > maxPdfBytes) {
    return { ok: false, status: 413, error: 'PDF exceeds the maximum allowed size.' };
  }
  // Confirm canonical base64 encoding with no trailing corrupted bits.
  if (decoded.toString('base64') !== cleanBase64) {
    return { ok: false, status: 400, error: 'Invalid base64 PDF payload.' };
  }

  // Verify PDF header magic bytes (%PDF-1.x or %PDF-2.x) and EOF marker in tail.
  const header = decoded.subarray(0, 8).toString('latin1');
  if (!PDF_HEADER_REGEX.test(header)) {
    return { ok: false, status: 400, error: 'Attachment must be a valid PDF.' };
  }
  const tailStart = Math.max(0, decoded.length - 1024);
  const tail = decoded.subarray(tailStart).toString('latin1');
  if (!tail.includes('%%EOF')) {
    return { ok: false, status: 400, error: 'Attachment must be a valid PDF.' };
  }

  return {
    ok: true,
    data: {
      consent: true,
      turnstileToken,
      pdfBase64: cleanBase64,
      pdfByteLength: decoded.length,
      name,
      requestId,
      language,
    },
  };
}
