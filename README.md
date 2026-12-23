# Discover Yourself Mailer

Standalone Node.js backend service (no frontend) that accepts PDF book submissions from `https://noone-123-afk.github.io`, verifies Cloudflare Turnstile, and emails the PDF attachment strictly to `one497303@gmail.com` via the Resend API.

## Endpoints

### `GET /health`
Returns service readiness JSON:
```json
{ "ok": true, "status": "ok", "service": "Discover Yourself Mailer" }
```

### `OPTIONS /send-book`
Strict CORS preflight handler allowing only `Origin: https://noone-123-afk.github.io`, method `POST, OPTIONS`, and header `Content-Type`.

### `POST /send-book`
Requires `Origin: https://noone-123-afk.github.io` and `Content-Type: application/json`.

Request body:
```json
{
  "consent": true,
  "turnstileToken": "<cloudflare-turnstile-token>",
  "pdfBase64": "<base64-encoded-pdf-or-pdf-data-uri>",
  "name": "Reader Name",
  "requestId": "req-12345",
  "language": "en"
}
```

Success response (`200 OK`):
```json
{
  "ok": true,
  "requestId": "req-12345",
  "messageId": "<resend-message-id>"
}
```

## Safeguards
- CORS and `Origin` checks strictly allow `https://noone-123-afk.github.io` only.
- Recipient address is fixed server-side to `one497303@gmail.com`.
- Explicit boolean `consent: true` is required.
- PDF payloads are size-limited (`MAX_PDF_BYTES`, default 5 MiB, ceiling 10 MiB), strictly base64-validated, and checked for valid `%PDF-1.x` / `%PDF-2.x` header magic bytes and `%%EOF` trailer.
- Cloudflare Turnstile tokens are verified server-side against `TURNSTILE_SECRET_KEY` and expected hostname `noone-123-afk.github.io`.
- No database, filesystem storage, or request/PDF logging.
- Ephemeral salted in-memory rate limiting per client IP (`10` requests per `15` minutes).

## Environment Variables
Configure in your deployment environment (do not commit secrets):
- `TURNSTILE_SECRET_KEY` (required) — Cloudflare Turnstile secret key.
- `RESEND_API_KEY` (required) — Resend API key.
- `RESEND_FROM_EMAIL` (optional) — Verified sender address in Resend (defaults to `Discover Yourself Mailer <onboarding@resend.dev>`).
- `MAX_PDF_BYTES` (optional) — Maximum decoded PDF size in bytes (default `5242880`, max `10485760`).
- `PORT` (optional) — Server port (default `3000`).

## Scripts
- `npm run dev` — Start development server on port 3000 (`tsx server.ts`).
- `npm run build` — Bundle backend to `server.js` via `esbuild`.
- `npm start` — Run production backend (`node server.ts`).
- `npm run lint` — Type-check with `tsc --noEmit`.
