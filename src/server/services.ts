import {
  EXPECTED_TURNSTILE_HOSTNAME,
  RECIPIENT_EMAIL,
  SERVICE_NAME,
  buildSafePdfFilename,
  escapeHtml,
  sanitizeHeaderText,
  type ValidatedBookRequest,
} from './validation.ts';

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_EMAILS_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = `${SERVICE_NAME} <onboarding@resend.dev>`;
const TURNSTILE_TIMEOUT_MS = 8000;
const RESEND_TIMEOUT_MS = 15000;

export interface TurnstileVerificationResult {
  ok: boolean;
  upstreamError?: boolean;
}

interface TurnstileApiResponse {
  success?: unknown;
  hostname?: unknown;
}

export async function verifyTurnstileToken(params: {
  secretKey: string;
  token: string;
  remoteIp?: string;
}): Promise<TurnstileVerificationResult> {
  const form = new URLSearchParams();
  form.set('secret', params.secretKey);
  form.set('response', params.token);
  if (params.remoteIp) {
    form.set('remoteip', params.remoteIp);
  }

  let response: Response;
  try {
    response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: form.toString(),
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
    });
  } catch {
    return { ok: false, upstreamError: true };
  }

  if (!response.ok) {
    return { ok: false, upstreamError: true };
  }

  let data: TurnstileApiResponse;
  try {
    data = (await response.json()) as TurnstileApiResponse;
  } catch {
    return { ok: false, upstreamError: true };
  }

  if (data.success !== true) {
    return { ok: false };
  }

  if (typeof data.hostname !== 'string') {
    return { ok: false };
  }

  if (data.hostname.toLowerCase() !== EXPECTED_TURNSTILE_HOSTNAME) {
    return { ok: false };
  }

  return { ok: true };
}

export interface ResendSendResult {
  ok: boolean;
  messageId?: string;
}

interface ResendApiResponse {
  id?: unknown;
}

function resolveFromAddress(envValue: string | undefined): string {
  if (!envValue) {
    return DEFAULT_FROM_EMAIL;
  }
  const trimmed = sanitizeHeaderText(envValue);
  if (!trimmed || trimmed.length > 200 || !trimmed.includes('@')) {
    return DEFAULT_FROM_EMAIL;
  }
  return trimmed;
}

export async function sendBookEmailViaResend(params: {
  apiKey: string;
  fromEnv?: string;
  payload: ValidatedBookRequest;
}): Promise<ResendSendResult> {
  const { payload } = params;
  const from = resolveFromAddress(params.fromEnv);
  const safeNameHeader = sanitizeHeaderText(payload.name);
  const safeRequestId = sanitizeHeaderText(payload.requestId);
  const safeLanguage = sanitizeHeaderText(payload.language);
  const filename = buildSafePdfFilename(safeRequestId);
  const subject = `Discover Yourself Book — ${safeNameHeader} (${safeRequestId})`;

  const textBody = [
    'A new Discover Yourself book PDF submission was received.',
    '',
    `Name: ${safeNameHeader}`,
    `Language: ${safeLanguage}`,
    `Request ID: ${safeRequestId}`,
    'Consent: Confirmed',
    `Attachment: ${filename} (${payload.pdfByteLength} bytes)`,
  ].join('\n');

  const htmlBody = [
    '<p>A new Discover Yourself book PDF submission was received.</p>',
    '<ul>',
    `<li><strong>Name:</strong> ${escapeHtml(safeNameHeader)}</li>`,
    `<li><strong>Language:</strong> ${escapeHtml(safeLanguage)}</li>`,
    `<li><strong>Request ID:</strong> ${escapeHtml(safeRequestId)}</li>`,
    '<li><strong>Consent:</strong> Confirmed</li>',
    `<li><strong>Attachment:</strong> ${escapeHtml(filename)} (${payload.pdfByteLength} bytes)</li>`,
    '</ul>',
  ].join('');

  let response: Response;
  try {
    response = await fetch(RESEND_EMAILS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `discover-yourself:${safeRequestId}`,
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT_EMAIL],
        subject,
        text: textBody,
        html: htmlBody,
        attachments: [
          {
            filename,
            content: payload.pdfBase64,
            content_type: 'application/pdf',
          },
        ],
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch {
    return { ok: false };
  }

  if (!response.ok) {
    return { ok: false };
  }

  try {
    const data = (await response.json()) as ResendApiResponse;
    return {
      ok: true,
      messageId: typeof data.id === 'string' ? data.id : undefined,
    };
  } catch {
    return { ok: true };
  }
}

export const DIAGNOSTIC_SAMPLE_PDF_BASE64 = Buffer.from(
  '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n' +
    '2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n' +
    '3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]>>endobj\n' +
    'xref\n0 4\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n' +
    'trailer<</Size 4/Root 1 0 R>>\nstartxref\n190\n%%EOF',
  'utf8',
).toString('base64');

export interface DiagnosticSendResult {
  ok: boolean;
  messageId?: string;
  recipient?: string;
  error?: string;
}

function resolveDiagnosticRecipient(envEmail: string | undefined): string {
  const cleaned = sanitizeHeaderText(envEmail ?? '');
  if (cleaned && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
    return cleaned;
  }
  return RECIPIENT_EMAIL;
}

export async function sendOwnerDiagnosticPdfViaResend(params: {
  apiKey: string;
  fromEnv?: string;
  ownerEmailEnv?: string;
}): Promise<DiagnosticSendResult> {
  const decoded = Buffer.from(DIAGNOSTIC_SAMPLE_PDF_BASE64, 'base64');
  const header = decoded.subarray(0, 8).toString('latin1');
  const tail = decoded.subarray(Math.max(0, decoded.length - 1024)).toString('latin1');
  if (
    decoded.toString('base64') !== DIAGNOSTIC_SAMPLE_PDF_BASE64 ||
    !/^%PDF-[12]\.[0-9]/.test(header) ||
    !tail.includes('%%EOF')
  ) {
    return { ok: false, error: 'Sample PDF failed validation.' };
  }

  const from = resolveFromAddress(params.fromEnv);
  const recipient = resolveDiagnosticRecipient(params.ownerEmailEnv);
  const probeId = `diag-${Date.now()}`;

  let response: Response;
  try {
    response = await fetch(RESEND_EMAILS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `discover-yourself:${probeId}`,
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: '[Diagnostic] Validated PDF Submission Test',
        text: `Owner diagnostic check (${probeId}): Turnstile bypassed strictly for authenticated owner session; PDF header/EOF validated (${decoded.length} bytes).`,
        attachments: [
          {
            filename: 'diagnostic-sample.pdf',
            content: DIAGNOSTIC_SAMPLE_PDF_BASE64,
            content_type: 'application/pdf',
          },
        ],
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch {
    return { ok: false, error: 'Resend request failed or timed out.' };
  }

  if (!response.ok) {
    let detail = `Resend rejected request (HTTP ${response.status}).`;
    try {
      const errBody = (await response.json()) as { message?: unknown; name?: unknown };
      const msg =
        typeof errBody.message === 'string'
          ? sanitizeHeaderText(errBody.message).slice(0, 220)
          : typeof errBody.name === 'string'
            ? sanitizeHeaderText(errBody.name).slice(0, 80)
            : '';
      if (msg) {
        detail = `HTTP ${response.status}: ${msg}`;
      }
    } catch {
      // Keep status-only error message
    }
    return { ok: false, error: detail };
  }

  try {
    const data = (await response.json()) as ResendApiResponse;
    return {
      ok: true,
      messageId: typeof data.id === 'string' ? data.id : undefined,
      recipient,
    };
  } catch {
    return { ok: true, recipient };
  }
}
