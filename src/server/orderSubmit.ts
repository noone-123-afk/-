import { ALL_CHAPTERS } from '../data/chapters.ts';
import { EXTENDED_AXES_META } from '../data/extendedBattery.ts';
import type { Language, LikertValue } from '../types/platform.ts';
import { buildCompactPrintHtml } from '../utils/exportCompactHtml.ts';
import { computeExtendedScoring } from '../utils/extendedScoring.ts';
import { deriveBookOrderId } from '../utils/mergeEngine.ts';
import { scoreChapter, suggestBookPhrase } from '../utils/scoring.ts';
import { buildSixChapterPack } from '../utils/sixChapterBlueprint.ts';
import {
  RECIPIENT_EMAIL,
  SERVICE_NAME,
  escapeHtml,
  sanitizeHeaderText,
} from './validation.ts';

const RESEND_EMAILS_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = `${SERVICE_NAME} <onboarding@resend.dev>`;
const RESEND_TIMEOUT_MS = 15_000;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export interface ValidatedOrderSubmit {
  consent: true;
  language: Language;
  fullName: string;
  customPhrase: string;
  deliveryMethod: 'whatsapp' | 'email';
  contactInfo: string;
  bookStartDate: string;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
}

export type OrderSubmitValidationResult =
  | { ok: true; data: ValidatedOrderSubmit }
  | { ok: false; status: 400; error: string };

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function resolveFromAddress(envValue: string | undefined): string {
  if (!envValue) return DEFAULT_FROM_EMAIL;
  const trimmed = sanitizeHeaderText(envValue);
  if (!trimmed || trimmed.length > 200 || !trimmed.includes('@')) {
    return DEFAULT_FROM_EMAIL;
  }
  return trimmed;
}

function resolveOwnerRecipient(envEmail: string | undefined): string {
  const cleaned = sanitizeHeaderText(envEmail ?? '');
  if (cleaned && EMAIL_REGEX.test(cleaned)) {
    return cleaned;
  }
  return RECIPIENT_EMAIL;
}

function buildSafeWaLink(rawPhone: string, prefillText: string): string | null {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 16) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(prefillText)}`;
}

function buildSafeMailtoLink(rawEmail: string, subject: string): string | null {
  const trimmed = sanitizeHeaderText(rawEmail);
  if (!EMAIL_REGEX.test(trimmed)) return null;
  return `mailto:${encodeURIComponent(trimmed)}?subject=${encodeURIComponent(subject)}`;
}

function buildSafeRefSlug(orderRef: string): string {
  return (
    orderRef
      .replace(/[^A-Za-z0-9_-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'book-order'
  );
}

export function validateOrderSubmitPayload(body: unknown): OrderSubmitValidationResult {
  if (!isPlainObject(body)) {
    return { ok: false, status: 400, error: 'Request body must be a JSON object.' };
  }

  if (body.consent !== true) {
    return { ok: false, status: 400, error: 'Explicit consent is required.' };
  }

  const language: Language = body.language === 'en' ? 'en' : 'ar';

  if (typeof body.fullName !== 'string') {
    return { ok: false, status: 400, error: 'Cover name is required.' };
  }
  const fullName = sanitizeHeaderText(body.fullName).slice(0, 120);
  if (!fullName) {
    return { ok: false, status: 400, error: 'Cover name is required.' };
  }

  const deliveryMethod: 'whatsapp' | 'email' =
    body.deliveryMethod === 'email' ? 'email' : 'whatsapp';

  if (typeof body.contactInfo !== 'string') {
    return { ok: false, status: 400, error: 'Delivery contact is required.' };
  }
  const contactInfo = sanitizeHeaderText(body.contactInfo).slice(0, 140);
  if (!contactInfo) {
    return { ok: false, status: 400, error: 'Delivery contact is required.' };
  }

  if (deliveryMethod === 'email') {
    if (!EMAIL_REGEX.test(contactInfo)) {
      return { ok: false, status: 400, error: 'Please provide a valid email address.' };
    }
  } else {
    const digits = contactInfo.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 16) {
      return {
        ok: false,
        status: 400,
        error: 'Please provide a valid WhatsApp phone number (with country code).',
      };
    }
  }

  const customPhrase =
    typeof body.customPhrase === 'string' && !CONTROL_CHARS_REGEX.test(body.customPhrase)
      ? body.customPhrase.trim().slice(0, 240)
      : '';

  const bookStartDate =
    typeof body.bookStartDate === 'string' && ISO_DATE_REGEX.test(body.bookStartDate)
      ? body.bookStartDate
      : new Date().toISOString().slice(0, 10);

  const answers: Record<string, LikertValue> = {};
  if (body.answers !== undefined) {
    if (!isPlainObject(body.answers)) {
      return { ok: false, status: 400, error: 'Invalid answers payload.' };
    }
    const entries = Object.entries(body.answers);
    if (entries.length > 220) {
      return { ok: false, status: 400, error: 'Too many answer entries.' };
    }
    for (const [key, val] of entries) {
      if (
        key.length > 40 ||
        CONTROL_CHARS_REGEX.test(key) ||
        !(val === 'skip' || val === 1 || val === 2 || val === 3 || val === 4 || val === 5)
      ) {
        continue;
      }
      answers[key] = val;
    }
  }

  const notes: Record<string, string> = {};
  if (body.notes !== undefined) {
    if (!isPlainObject(body.notes)) {
      return { ok: false, status: 400, error: 'Invalid notes payload.' };
    }
    const entries = Object.entries(body.notes);
    if (entries.length > 40) {
      return { ok: false, status: 400, error: 'Too many note entries.' };
    }
    for (const [key, val] of entries) {
      if (key.length > 60 || CONTROL_CHARS_REGEX.test(key) || typeof val !== 'string') {
        continue;
      }
      notes[key] = val.slice(0, 5000);
    }
  }

  return {
    ok: true,
    data: {
      consent: true,
      language,
      fullName,
      customPhrase,
      deliveryMethod,
      contactInfo,
      bookStartDate,
      answers,
      notes,
    },
  };
}

export interface OrderEmailDispatchResult {
  ok: boolean;
  orderRef: string;
  messageId?: string;
  error?: string;
}

export function buildOwnerOrderPackage(payload: ValidatedOrderSubmit) {
  const answeredCount = Object.keys(payload.answers).length;
  const orderRef = deriveBookOrderId(payload.bookStartDate, answeredCount);
  const safeSlug = buildSafeRefSlug(orderRef);

  const chapterScores: Record<string, ReturnType<typeof scoreChapter>> = {};
  for (const ch of ALL_CHAPTERS) {
    chapterScores[ch.id] = scoreChapter(ch, payload.answers);
  }
  const suggestedPhrase = suggestBookPhrase(ALL_CHAPTERS, chapterScores);
  const effectivePhrase = payload.customPhrase
    ? { ar: payload.customPhrase, en: payload.customPhrase }
    : suggestedPhrase;

  const extendedScoring = computeExtendedScoring(payload.answers, payload.notes);
  const sixChapterPack = buildSixChapterPack(payload.answers, payload.notes, orderRef);

  const bookHtml = buildCompactPrintHtml({
    fullName: payload.fullName,
    issueDate: payload.bookStartDate,
    chapters: ALL_CHAPTERS,
    pack: sixChapterPack,
  });

  const ownerImportJson = JSON.stringify(
    {
      language: payload.language,
      fullName: payload.fullName,
      customPhrase: payload.customPhrase || effectivePhrase[payload.language],
      deliveryMethod: payload.deliveryMethod,
      contactInfo: payload.contactInfo,
      answers: payload.answers,
      notes: payload.notes,
      completedChapters: ALL_CHAPTERS.filter(
        (c) => (chapterScores[c.id]?.completionPercent ?? 0) >= 100,
      ).map((c) => c.id),
      bookStartDate: payload.bookStartDate,
      orderRefCode: orderRef,
      orderPriceUsd: 10,
      submittedAt: new Date().toISOString(),
    },
    null,
    2,
  );

  const [top1, top2] = sixChapterPack.top_two_axes;
  const topAxesLabel = `${top1} (${EXTENDED_AXES_META[top1].label.ar}) + ${top2} (${EXTENDED_AXES_META[top2].label.ar})`;

  return {
    orderRef,
    bookFilename: `discover-yourself-${safeSlug}.html`,
    jsonFilename: `order-${safeSlug}.json`,
    bookHtml,
    ownerImportJson,
    topAxesLabel,
    answeredCount,
    validityStatus: extendedScoring.validity.status,
    safetyTriggered: extendedScoring.safety_gate.triggered,
    effectivePhrase,
  };
}

export async function sendCustomerOrderToOwnerViaResend(params: {
  apiKey: string;
  fromEnv?: string;
  ownerEmailEnv?: string;
  payload: ValidatedOrderSubmit;
}): Promise<OrderEmailDispatchResult> {
  const pkg = buildOwnerOrderPackage(params.payload);
  const recipient = resolveOwnerRecipient(params.ownerEmailEnv);
  const from = resolveFromAddress(params.fromEnv);
  const { payload } = params;

  const safeName = escapeHtml(payload.fullName);
  const safeContact = escapeHtml(payload.contactInfo);
  const safeRef = escapeHtml(pkg.orderRef);
  const safeAxes = escapeHtml(pkg.topAxesLabel);
  const safeValidity = escapeHtml(pkg.validityStatus);
  const deliveryLabelAr =
    payload.deliveryMethod === 'email' ? 'البريد الإلكتروني' : 'واتساب';

  const ownerReplyText =
    `مرحباً ${payload.fullName}، وصلني طلب كتابك الشخصي «اكتشف ذاتك» برقم المرجع (${pkg.orderRef}). ` +
    'النسخة جاهزة لديّ حالياً — يمكننا الاتفاق على تحويل الـ 10 دولار وسأرسل لك الكتاب مباشرة بعد التأكيد.';

  const directWaUrl =
    payload.deliveryMethod === 'whatsapp'
      ? buildSafeWaLink(payload.contactInfo, ownerReplyText)
      : null;
  const directMailUrl =
    payload.deliveryMethod === 'email'
      ? buildSafeMailtoLink(
          payload.contactInfo,
          `كتابك الشخصي: اكتشف ذاتك (${pkg.orderRef})`,
        )
      : null;

  const actionButtonHtml = directWaUrl
    ? `<p style="margin:18px 0;"><a href="${escapeHtml(directWaUrl)}" style="display:inline-block;background:#1f3a3d;color:#ffffff;text-decoration:none;padding:11px 20px;border-radius:6px;font-weight:bold;">مراسلة العميل على واتساب للاتفاق وإرسال الكتاب</a></p>`
    : directMailUrl
      ? `<p style="margin:18px 0;"><a href="${escapeHtml(directMailUrl)}" style="display:inline-block;background:#1f3a3d;color:#ffffff;text-decoration:none;padding:11px 20px;border-radius:6px;font-weight:bold;">مراسلة العميل عبر البريد الإلكتروني</a></p>`
      : '';

  const safetyBannerHtml = pkg.safetyTriggered
    ? `<div style="background:#f8ecef;border:1px solid #e2c1c7;color:#6e2731;padding:12px 14px;border-radius:6px;margin:14px 0;font-size:13px;"><strong>تنبيه بوابة الأمان:</strong> تم رصد صياغة تتطلب مراجعة هادئة — يرجى الإبقاء على إحالة المختص اللطيفة في الفصل المعني.</div>`
    : '';

  const subject = `طلب كتاب جديد — ${sanitizeHeaderText(payload.fullName)} (${sanitizeHeaderText(pkg.orderRef)})`;

  const htmlBody = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="UTF-8" /></head>
<body style="font-family:Tajawal,Arial,sans-serif;background:#f7f5f0;color:#222629;padding:24px;line-height:1.8;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2ddd2;border-radius:10px;padding:24px;">
    <div style="border-bottom:2px solid #b88b4a;padding-bottom:12px;margin-bottom:18px;">
      <div style="font-size:12px;color:#b88b4a;font-weight:bold;">طلب جديد · محفوظ لديك لإرساله بعد تأكيد الـ $10</div>
      <h1 style="margin:4px 0 0;font-size:22px;color:#1f3a3d;">كتاب «اكتشف ذاتك» — ${safeName}</h1>
    </div>

    <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
      <tr><td style="padding:6px 0;color:#5f6769;width:150px;">رقم المرجع (الكود):</td><td style="padding:6px 0;font-weight:bold;">${safeRef}</td></tr>
      <tr><td style="padding:6px 0;color:#5f6769;">الاسم على الغلاف:</td><td style="padding:6px 0;font-weight:bold;">${safeName}</td></tr>
      <tr><td style="padding:6px 0;color:#5f6769;">رقم / بريد العميل:</td><td style="padding:6px 0;font-weight:bold;direction:ltr;text-align:right;">${safeContact}</td></tr>
      <tr><td style="padding:6px 0;color:#5f6769;">طريقة الإرسال المفضلة:</td><td style="padding:6px 0;">${deliveryLabelAr}</td></tr>
      <tr><td style="padding:6px 0;color:#5f6769;">عدد الإجابات المسجّلة:</td><td style="padding:6px 0;">${pkg.answeredCount} إجابة</td></tr>
      <tr><td style="padding:6px 0;color:#5f6769;">أعلى محورين:</td><td style="padding:6px 0;">${safeAxes}</td></tr>
      <tr><td style="padding:6px 0;color:#5f6769;">مؤشر الاتساق (VL):</td><td style="padding:6px 0;">${safeValidity}</td></tr>
    </table>

    ${safetyBannerHtml}
    ${actionButtonHtml}

    <div style="background:#f7f5f0;border-right:4px solid #1f3a3d;padding:14px 16px;border-radius:6px;font-size:13px;margin-top:18px;">
      <strong style="color:#1f3a3d;">خطواتك لإرسال الكتاب للعميل بعد الاتفاق على الدفع ($10):</strong>
      <ol style="margin:8px 0 0;padding-right:20px;">
        <li>تواصل مع العميل على الرقم/البريد الموضح أعلاه للاتفاق على طريقة دفع الـ 10 دولار.</li>
        <li>افتح المرفق <strong>${escapeHtml(pkg.bookFilename)}</strong> في المتصفح ثم اضغط <strong>طباعة ← حفظ بصيغة PDF</strong> (النسخة الأنيقة من 9 صفحات).</li>
        <li>ولإصدار النسخة الكاملة (200 صفحة) أو تعديل النصوص قبل الإرسال: استورد المرفق <strong>${escapeHtml(pkg.jsonFilename)}</strong> داخل بوابة المالك (<code>#owner</code>).</li>
        <li>بعد استلام المبلغ، أرسل ملف PDF النهائي للعميل عبر واتساب أو البريد الإلكتروني.</li>
      </ol>
    </div>
  </div>
</body>
</html>`;

  const textBody = [
    `طلب كتاب جديد — ${payload.fullName} (${pkg.orderRef})`,
    `رقم/بريد العميل: ${payload.contactInfo} (${deliveryLabelAr})`,
    `عدد الإجابات: ${pkg.answeredCount}`,
    `أعلى محورين: ${pkg.topAxesLabel}`,
    `مؤشر الاتساق: ${pkg.validityStatus}`,
    pkg.safetyTriggered ? 'تنبيه: بوابة الأمان مفعّلة.' : '',
    directWaUrl ? `رابط واتساب للرد: ${directWaUrl}` : '',
    '',
    'المرفقات:',
    `1. ${pkg.bookFilename} — الكتاب المخصّص جاهز للفتح والطباعة/الحفظ كـ PDF.`,
    `2. ${pkg.jsonFilename} — ملف الطلب للاستيراد الاختياري داخل #owner لتعديل النصوص أو طباعة نسخة الـ 200 صفحة.`,
  ]
    .filter(Boolean)
    .join('\n');

  let response: Response;
  try {
    response = await fetch(RESEND_EMAILS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `discover-yourself:order:${pkg.orderRef}:${Date.now()}`,
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject,
        html: htmlBody,
        text: textBody,
        attachments: [
          {
            filename: pkg.bookFilename,
            content: Buffer.from(pkg.bookHtml, 'utf8').toString('base64'),
            content_type: 'text/html; charset=utf-8',
          },
          {
            filename: pkg.jsonFilename,
            content: Buffer.from(pkg.ownerImportJson, 'utf8').toString('base64'),
            content_type: 'application/json',
          },
        ],
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch {
    return {
      ok: false,
      orderRef: pkg.orderRef,
      error: 'Unable to reach email service right now.',
    };
  }

  if (!response.ok) {
    return {
      ok: false,
      orderRef: pkg.orderRef,
      error: `Email service rejected request (HTTP ${response.status}).`,
    };
  }

  try {
    const data = (await response.json()) as { id?: unknown };
    return {
      ok: true,
      orderRef: pkg.orderRef,
      messageId: typeof data.id === 'string' ? data.id : undefined,
    };
  } catch {
    return { ok: true, orderRef: pkg.orderRef };
  }
}
