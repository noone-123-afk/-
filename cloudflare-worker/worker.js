/**
 * Discover Yourself — Cloudflare Worker API
 * Deploy by copying this entire file into Cloudflare Workers -> discover-yourself-mailer -> Edit code -> Deploy.
 *
 * Required Secrets (Cloudflare Dashboard -> Settings -> Variables and Secrets):
 * - OWNER_REVIEW_PASSCODE : Your private owner portal passcode (8+ chars)
 * - RESEND_API_KEY        : Optional (needed to send order/book emails via Resend)
 * - RESEND_FROM_EMAIL     : Optional (verified sender email, e.g. "Discover Yourself <noreply@trueselfid.shop>")
 * - OWNER_ALERT_EMAIL     : Optional (defaults to "one497303@gmail.com")
 *
 * Optional Binding:
 * - ORDERS_KV             : Optional Workers KV namespace to persist submitted orders inbox
 */

const SESSION_TTL_SECONDS = 4 * 60 * 60; // 4 hours
const DEFAULT_OWNER_EMAIL = 'one497303@gmail.com';
const DEFAULT_FROM_EMAIL = 'Discover Yourself <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_ORIGINS = new Set([
  'https://trueselfid.shop',
  'https://www.trueselfid.shop',
  'https://one497303.github.io',
]);

// Best-effort per-isolate login rate limiting (8 failed attempts / 15 min per IP).
const loginAttempts = new Map();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 8;

function getCorsHeaders(request) {
  const origin = (request.headers.get('Origin') || '').trim();
  const headers = {
    Vary: 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
  };
  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, DELETE, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
}

function jsonResponse(request, data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...getCorsHeaders(request),
      ...extraHeaders,
    },
  });
}

function getEnvPasscode(env) {
  return typeof env.OWNER_REVIEW_PASSCODE === 'string'
    ? env.OWNER_REVIEW_PASSCODE.trim()
    : '';
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeader(value, maxLen = 140) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function encodeBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function decodeBase64Url(text) {
  try {
    const padded = text.replaceAll('-', '+').replaceAll('_', '/') + '==='.slice((text.length + 3) % 4);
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

function timingSafeEqualBytes(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256Bytes(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return new Uint8Array(digest);
}

async function timingSafeTextMatch(candidate, expected) {
  const [a, b] = await Promise.all([sha256Bytes(candidate), sha256Bytes(expected)]);
  return timingSafeEqualBytes(a, b);
}

async function deriveSigningKey(passcode) {
  const keyMaterial = await sha256Bytes(`dy-owner-session-v1:${passcode}`);
  return crypto.subtle.importKey(
    'raw',
    keyMaterial,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
}

async function createSessionToken(passcode) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonceBytes = crypto.getRandomValues(new Uint8Array(12));
  const payload = encodeBase64Url(
    new TextEncoder().encode(JSON.stringify({ exp, n: encodeBase64Url(nonceBytes), r: 'owner' })),
  );
  const key = await deriveSigningKey(passcode);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)));
  return `${payload}.${encodeBase64Url(sig)}`;
}

async function verifySessionToken(request, env) {
  const passcode = getEnvPasscode(env);
  if (!passcode) return false;
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64 || payloadB64.length > 256 || sigB64.length > 128) return false;

  const key = await deriveSigningKey(passcode);
  const expectedSig = new Uint8Array(
    await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64)),
  );
  const providedSig = decodeBase64Url(sigB64);
  if (!timingSafeEqualBytes(providedSig, expectedSig)) return false;

  const payloadBytes = decodeBase64Url(payloadB64);
  if (!payloadBytes) return false;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes));
    if (!parsed || parsed.r !== 'owner' || typeof parsed.exp !== 'number') return false;
    return parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function checkLoginRateLimit(request) {
  const ip = (request.headers.get('CF-Connecting-IP') || 'unknown').slice(0, 64);
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    return { allowed: true, ip };
  }
  if (entry.count >= LOGIN_MAX_ATTEMPTS) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }
  return { allowed: true, ip };
}

function recordLoginFailure(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginFailures(ip) {
  loginAttempts.delete(ip);
}

async function readJsonBody(request, maxBytes = 128 * 1024) {
  const len = Number(request.headers.get('Content-Length') || '0');
  if (len > maxBytes) {
    return { ok: false, status: 413, error: 'Request body too large.' };
  }
  const text = await request.text();
  if (text.length > maxBytes) {
    return { ok: false, status: 413, error: 'Request body too large.' };
  }
  try {
    return { ok: true, data: text ? JSON.parse(text) : {} };
  } catch {
    return { ok: false, status: 400, error: 'Invalid JSON body.' };
  }
}

async function sendResendEmail(env, { to, subject, html, text }) {
  const apiKey = typeof env.RESEND_API_KEY === 'string' ? env.RESEND_API_KEY.trim() : '';
  if (!apiKey) {
    return { ok: false, code: 'EMAIL_NOT_CONFIGURED', error: 'RESEND_API_KEY is not configured.' };
  }
  const from =
    typeof env.RESEND_FROM_EMAIL === 'string' && env.RESEND_FROM_EMAIL.trim()
      ? env.RESEND_FROM_EMAIL.trim()
      : DEFAULT_FROM_EMAIL;
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to: Array.isArray(to) ? to : [to], subject, html, text }),
    });
    const json = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return { ok: false, error: json.message || `Resend returned HTTP ${resp.status}.` };
    }
    return { ok: true, messageId: json.id || '' };
  } catch {
    return { ok: false, error: 'Failed to reach email delivery service.' };
  }
}

async function loadOrdersFromKv(env) {
  if (!env.ORDERS_KV || typeof env.ORDERS_KV.get !== 'function') return [];
  try {
    const raw = await env.ORDERS_KV.get('orders_index_v1');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveOrderToKv(env, order) {
  if (!env.ORDERS_KV || typeof env.ORDERS_KV.put !== 'function') return false;
  try {
    const existing = await loadOrdersFromKv(env);
    const updated = [order, ...existing].slice(0, 200);
    await env.ORDERS_KV.put('orders_index_v1', JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

async function removeOrderFromKv(env, orderKey) {
  if (!env.ORDERS_KV || typeof env.ORDERS_KV.put !== 'function') return false;
  try {
    const existing = await loadOrdersFromKv(env);
    const filtered = existing.filter((o) => {
      const key = o.submissionId ? `${o.orderRef}:${o.submissionId}` : o.orderRef;
      return key !== orderKey && o.orderRef !== orderKey;
    });
    await env.ORDERS_KV.put('orders_index_v1', JSON.stringify(filtered));
    return filtered.length !== existing.length;
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: getCorsHeaders(request) });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const passcode = getEnvPasscode(env);
    const ownerEmail =
      typeof env.OWNER_ALERT_EMAIL === 'string' && EMAIL_RE.test(env.OWNER_ALERT_EMAIL.trim())
        ? env.OWNER_ALERT_EMAIL.trim()
        : DEFAULT_OWNER_EMAIL;

    if (path === '/' && request.method === 'GET') {
      return jsonResponse(request, { ok: true, service: 'discover-yourself-api' });
    }

    if (path === '/api/owner/status' && request.method === 'GET') {
      return jsonResponse(request, {
        ok: true,
        configured: passcode.length > 0,
        envManaged: passcode.length > 0,
        claimAllowed: false,
      });
    }

    if (path === '/api/owner/claim' && request.method === 'POST') {
      return jsonResponse(
        request,
        {
          ok: false,
          error: passcode
            ? 'Owner passcode is already configured.'
            : 'OWNER_REVIEW_PASSCODE must be configured in Cloudflare Secrets.',
        },
        passcode ? 409 : 503,
      );
    }

    if (path === '/api/owner/login' && request.method === 'POST') {
      const limit = checkLoginRateLimit(request);
      if (!limit.allowed) {
        return jsonResponse(
          request,
          { ok: false, error: 'Too many attempts. Try again later.' },
          429,
          { 'Retry-After': String(limit.retryAfter) },
        );
      }
      if (!passcode) {
        return jsonResponse(
          request,
          { ok: false, error: 'OWNER_REVIEW_PASSCODE must be configured in production environment.' },
          503,
        );
      }
      const parsed = await readJsonBody(request, 4096);
      if (!parsed.ok) return jsonResponse(request, { ok: false, error: parsed.error }, parsed.status);
      const candidate = typeof parsed.data?.passcode === 'string' ? parsed.data.passcode.trim() : '';
      if (!candidate || !(await timingSafeTextMatch(candidate, passcode))) {
        recordLoginFailure(limit.ip);
        return jsonResponse(request, { ok: false, error: 'Invalid passcode.' }, 401);
      }
      clearLoginFailures(limit.ip);
      const token = await createSessionToken(passcode);
      return jsonResponse(request, { ok: true, token });
    }

    if (path === '/api/owner/verify' && request.method === 'GET') {
      const ok = await verifySessionToken(request, env);
      if (!ok) return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401);
      return jsonResponse(request, { ok: true });
    }

    if (path === '/api/owner/logout' && request.method === 'POST') {
      return jsonResponse(request, { ok: true });
    }

    if (path === '/api/owner/orders' && request.method === 'GET') {
      const ok = await verifySessionToken(request, env);
      if (!ok) return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401);
      const orders = await loadOrdersFromKv(env);
      return jsonResponse(request, {
        ok: true,
        orders,
        mailConfig: {
          emailConfigured: Boolean(typeof env.RESEND_API_KEY === 'string' && env.RESEND_API_KEY.trim()),
          fromConfigured: Boolean(typeof env.RESEND_FROM_EMAIL === 'string' && env.RESEND_FROM_EMAIL.trim()),
          ownerEmailConfigured: Boolean(typeof env.OWNER_ALERT_EMAIL === 'string' && env.OWNER_ALERT_EMAIL.trim()),
          recipientEmail: ownerEmail,
        },
      });
    }

    if (path.startsWith('/api/owner/orders/') && request.method === 'DELETE') {
      const ok = await verifySessionToken(request, env);
      if (!ok) return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401);
      const orderRef = decodeURIComponent(path.slice('/api/owner/orders/'.length)).trim();
      if (!orderRef || orderRef.length > 120) {
        return jsonResponse(request, { ok: false, error: 'Invalid order reference.' }, 400);
      }
      const removed = await removeOrderFromKv(env, orderRef);
      return jsonResponse(request, { ok: true, removed });
    }

    if (path === '/api/orders/submit' && request.method === 'POST') {
      const parsed = await readJsonBody(request, 256 * 1024);
      if (!parsed.ok) return jsonResponse(request, { ok: false, error: parsed.error }, parsed.status);
      const body = parsed.data || {};
      if (body.consent !== true) {
        return jsonResponse(request, { ok: false, error: 'Explicit consent is required.' }, 400);
      }
      const deliveryMethod = body.deliveryMethod === 'email' ? 'email' : 'whatsapp';
      const contactInfo = sanitizeHeader(body.contactInfo, 140);
      if (!contactInfo) {
        return jsonResponse(request, { ok: false, error: 'Delivery contact is required.' }, 400);
      }
      if (deliveryMethod === 'email' && !EMAIL_RE.test(contactInfo)) {
        return jsonResponse(request, { ok: false, error: 'Invalid email address.' }, 400);
      }
      const fullName = sanitizeHeader(body.fullName, 120);
      const customPhrase = sanitizeHeader(body.customPhrase, 240);
      const bookStartDate = sanitizeHeader(body.bookStartDate, 20);
      const language = body.language === 'en' ? 'en' : 'ar';
      const answers = body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers) ? body.answers : {};
      const notes = body.notes && typeof body.notes === 'object' && !Array.isArray(body.notes) ? body.notes : {};
      const orderRef = `DY-${Date.now().toString(36).toUpperCase()}`;
      const submissionId = encodeBase64Url(crypto.getRandomValues(new Uint8Array(6)));

      const orderRecord = {
        orderRef,
        submissionId,
        createdAt: new Date().toISOString(),
        language,
        fullName,
        customPhrase,
        deliveryMethod,
        contactInfo,
        bookStartDate,
        demographics: body.demographics,
        answers,
        notes,
        answerCount: Object.keys(answers).length,
      };
      const inboxSaved = await saveOrderToKv(env, orderRecord);

      const safeName = escapeHtml(fullName || 'Anonymous');
      const safeContact = escapeHtml(contactInfo);
      const safePhrase = escapeHtml(customPhrase || '-');
      const mailRes = await sendResendEmail(env, {
        to: ownerEmail,
        subject: `New Discover Yourself Book Order: ${orderRef}`,
        html: `<div style="font-family:system-ui,sans-serif;line-height:1.7">
          <h2>New Book Order Request (${escapeHtml(orderRef)})</h2>
          <p><strong>Name / Nickname:</strong> ${safeName}</p>
          <p><strong>Delivery Method:</strong> ${escapeHtml(deliveryMethod)}</p>
          <p><strong>Contact:</strong> ${safeContact}</p>
          <p><strong>Phrase:</strong> ${safePhrase}</p>
          <p><strong>Answered Items:</strong> ${Object.keys(answers).length}</p>
          <p><strong>Language:</strong> ${escapeHtml(language)}</p>
        </div>`,
        text: `Order: ${orderRef}\nName: ${fullName || 'Anonymous'}\nMethod: ${deliveryMethod}\nContact: ${contactInfo}\nPhrase: ${customPhrase}\nAnswered: ${Object.keys(answers).length}`,
      });

      return jsonResponse(request, {
        ok: true,
        orderRef,
        inboxSaved,
        emailDelivered: mailRes.ok,
        ...(mailRes.code ? { emailCode: mailRes.code } : {}),
        ...(!mailRes.ok && mailRes.error ? { emailError: mailRes.error } : {}),
      });
    }

    if (path === '/api/owner/send-to-customer' && request.method === 'POST') {
      const ok = await verifySessionToken(request, env);
      if (!ok) return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401);
      const parsed = await readJsonBody(request, 128 * 1024);
      if (!parsed.ok) return jsonResponse(request, { ok: false, error: parsed.error }, parsed.status);
      const body = parsed.data || {};
      const recipientEmail = sanitizeHeader(body.recipientEmail, 160);
      if (!EMAIL_RE.test(recipientEmail)) {
        return jsonResponse(request, { ok: false, error: 'Valid recipient email is required.' }, 400);
      }
      const orderRef = sanitizeHeader(body.orderRef || `DY-${Date.now().toString(36).toUpperCase()}`, 80);
      const language = body.language === 'en' ? 'en' : 'ar';
      const safeName = escapeHtml(sanitizeHeader(body.fullName, 120) || (language === 'ar' ? 'القارئ الكريم' : 'Valued Reader'));

      const subject =
        language === 'ar'
          ? `كتابك الشخصي من اكتشف ذاتك — مرجع ${orderRef}`
          : `Your Personalized Discover Yourself Book — Ref ${orderRef}`;
      const html =
        language === 'ar'
          ? `<div dir="rtl" style="font-family:system-ui,sans-serif;line-height:1.9"><h2>مرحباً ${safeName}</h2><p>شكراً لتأكيد طلبك (${escapeHtml(orderRef)}). يسعدنا تواصلك معنا لاستلام النسخة الكاملة من كتابك الشخصي.</p><p>لأي استفسار أو إعادة إرسال خلال 48 ساعة: ${escapeHtml(ownerEmail)}</p></div>`
          : `<div style="font-family:system-ui,sans-serif;line-height:1.8"><h2>Hello ${safeName}</h2><p>Thank you for confirming your order (${escapeHtml(orderRef)}). Our team will assist you with delivery of your complete personalized book.</p><p>Support within 48 hours: ${escapeHtml(ownerEmail)}</p></div>`;

      const mailRes = await sendResendEmail(env, {
        to: recipientEmail,
        subject,
        html,
        text: subject,
      });
      if (!mailRes.ok) {
        return jsonResponse(
          request,
          { ok: false, orderRef, code: mailRes.code, error: mailRes.error || 'Failed to email customer.' },
          mailRes.code === 'EMAIL_NOT_CONFIGURED' ? 503 : 502,
        );
      }
      return jsonResponse(request, { ok: true, orderRef, messageId: mailRes.messageId, recipientEmail });
    }

    if (path === '/api/diagnostics/resend-pdf' && request.method === 'POST') {
      const ok = await verifySessionToken(request, env);
      if (!ok) return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401);
      const mailRes = await sendResendEmail(env, {
        to: ownerEmail,
        subject: 'Discover Yourself — Diagnostic Email Check',
        html: '<p>Resend email configuration on your Cloudflare Worker is working.</p>',
        text: 'Resend email configuration on your Cloudflare Worker is working.',
      });
      if (!mailRes.ok) {
        return jsonResponse(
          request,
          { ok: false, error: mailRes.error || 'Failed to send diagnostic email.' },
          mailRes.code === 'EMAIL_NOT_CONFIGURED' ? 503 : 502,
        );
      }
      return jsonResponse(request, { ok: true, id: mailRes.messageId, recipient: ownerEmail });
    }

    return jsonResponse(request, { ok: false, error: 'Not found.' }, 404);
  },
};
