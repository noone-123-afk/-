import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { OwnerAuthService, type SessionPersistenceAdapter } from './src/server/ownerAuth.ts';
import { EphemeralRateLimiter } from './src/server/rateLimit.ts';
import {
  sendBookEmailViaResend,
  sendOwnerDiagnosticPdfViaResend,
  verifyTurnstileToken,
} from './src/server/services.ts';
import {
  buildOwnerOrderPackage,
  sendBookToCustomerViaResend,
  sendCustomerOrderToOwnerViaResend,
  toStoredOwnerOrder,
  validateOrderSubmitPayload,
  validateOwnerCustomerSendPayload,
} from './src/server/orderSubmit.ts';
import {
  OwnerOrderStore,
  createEncryptedFileOrderAdapter,
  type OrderPersistenceAdapter,
} from './src/server/orderStore.ts';
import {
  ALLOWED_ORIGIN,
  SERVICE_NAME,
  maxJsonBodyBytesForPdf,
  resolveMaxPdfBytes,
  resolveRecipientEmail,
  validateSendBookPayload,
} from './src/server/validation.ts';

dotenv.config({ quiet: true });

export interface ServerConfig {
  maxPdfBytes: number;
  turnstileSecretKey: string;
  resendApiKey: string;
  resendFromEmail?: string;
  rateLimitMaxRequests?: number;
  rateLimitWindowMs?: number;
  orderStoreAdapter?: OrderPersistenceAdapter;
  sessionStoreAdapter?: SessionPersistenceAdapter;
}

function normalizeRemoteIp(rawIp: string | undefined): string | undefined {
  if (!rawIp) {
    return undefined;
  }
  const trimmed = rawIp.trim();
  if (!trimmed) {
    return undefined;
  }
  return trimmed.startsWith('::ffff:') ? trimmed.slice(7) : trimmed;
}

function readConfigFromEnv(): ServerConfig {
  return {
    maxPdfBytes: resolveMaxPdfBytes(process.env.MAX_PDF_BYTES),
    turnstileSecretKey: (process.env.TURNSTILE_SECRET_KEY ?? '').trim(),
    resendApiKey: (process.env.RESEND_API_KEY ?? '').trim(),
    resendFromEmail: process.env.RESEND_FROM_EMAIL,
  };
}

function applyAllowedCorsHeaders(res: Response): void {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
}

export function createApp(customConfig?: ServerConfig) {
  const getConfig = (): ServerConfig => customConfig ?? readConfigFromEnv();
  const initialMaxPdfBytes = getConfig().maxPdfBytes;
  const maxJsonBytes = maxJsonBodyBytesForPdf(initialMaxPdfBytes);

  const app = express();
  const rateLimiter = new EphemeralRateLimiter({
    maxRequests: customConfig?.rateLimitMaxRequests ?? 10,
    windowMs: customConfig?.rateLimitWindowMs ?? 15 * 60 * 1000,
  });
  const diagnosticLimiter = new EphemeralRateLimiter({
    maxRequests: 1,
    windowMs: 60 * 1000, // 1-minute cooldown to protect Resend quota
  });
  const orderSubmitLimiter = new EphemeralRateLimiter({
    maxRequests: 5,
    windowMs: 15 * 60 * 1000, // Limit public order submissions per IP
  });
  const ownerCustomerSendLimiter = new EphemeralRateLimiter({
    maxRequests: 10,
    windowMs: 15 * 60 * 1000, // Guard owner-triggered customer delivery emails
  });
  const envOrderStorePath = (process.env.OWNER_ORDERS_STORE_PATH ?? '').trim();
  const envOrderStoreSecret = (process.env.OWNER_STORE_SECRET ?? '').trim();
  const defaultOrderAdapter =
    !customConfig?.orderStoreAdapter &&
    envOrderStorePath.length > 0 &&
    envOrderStoreSecret.length >= 16
      ? createEncryptedFileOrderAdapter(envOrderStorePath, envOrderStoreSecret)
      : undefined;
  const ownerAuth = new OwnerAuthService({
    sessionStore: customConfig?.sessionStoreAdapter,
  });
  const orderStore = new OwnerOrderStore(
    customConfig?.orderStoreAdapter ?? defaultOrderAdapter,
  );

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline security headers for a stateless, non-cached JSON API.
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
  });

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({
      ok: true,
      status: 'ok',
      service: SERVICE_NAME,
    });
  });

  // Strict CORS preflight for the GitHub Pages origin only.
  app.options('/send-book', (req: Request, res: Response) => {
    res.setHeader('Vary', 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers');
    const origin = req.headers.origin;
    if (origin !== ALLOWED_ORIGIN) {
      res.status(403).json({ ok: false, error: 'Origin not allowed.' });
      return;
    }

    applyAllowedCorsHeaders(res);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '600');
    res.status(204).end();
  });

  const enforceAllowedOrigin = (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Vary', 'Origin');
    if (req.headers.origin !== ALLOWED_ORIGIN) {
      res.status(403).json({ ok: false, error: 'Origin not allowed.' });
      return;
    }
    applyAllowedCorsHeaders(res);
    next();
  };

  const enforceRateLimit = (req: Request, res: Response, next: NextFunction) => {
    const clientIp = normalizeRemoteIp(req.ip) ?? 'unknown';
    const decision = rateLimiter.check(clientIp);
    if (!decision.allowed) {
      if (decision.retryAfterSeconds) {
        res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      }
      res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
      return;
    }
    next();
  };

  const enforceJsonContentType = (req: Request, res: Response, next: NextFunction) => {
    if (!req.is('application/json')) {
      res.status(415).json({ ok: false, error: 'Content-Type must be application/json.' });
      return;
    }
    next();
  };

  const parseSendBookJson = express.json({
    limit: maxJsonBytes,
    strict: true,
  });

  const handleJsonParseError = (
    err: unknown,
    _req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    if (!err) {
      next();
      return;
    }
    const statusCandidate =
      typeof err === 'object' && err !== null && 'type' in err
        ? String((err as { type?: unknown }).type)
        : '';
    if (statusCandidate === 'entity.too.large') {
      res.status(413).json({ ok: false, error: 'Request payload exceeds the maximum allowed size.' });
      return;
    }
    res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
  };

  app.post(
    '/send-book',
    enforceAllowedOrigin,
    enforceRateLimit,
    enforceJsonContentType,
    parseSendBookJson,
    handleJsonParseError,
    async (req: Request, res: Response) => {
      const config = getConfig();
      if (!config.turnstileSecretKey || !config.resendApiKey) {
        res.status(503).json({ ok: false, error: 'Service is not configured.' });
        return;
      }

      const validation = validateSendBookPayload(req.body, config.maxPdfBytes);
      if (!validation.ok) {
        res.status(validation.status).json({ ok: false, error: validation.error });
        return;
      }

      const remoteIp = normalizeRemoteIp(req.ip);
      const turnstile = await verifyTurnstileToken({
        secretKey: config.turnstileSecretKey,
        token: validation.data.turnstileToken,
        remoteIp,
      });

      if (!turnstile.ok) {
        if (turnstile.upstreamError) {
          res.status(502).json({ ok: false, error: 'Verification service is unavailable.' });
          return;
        }
        res.status(403).json({ ok: false, error: 'Verification failed.' });
        return;
      }

      const emailResult = await sendBookEmailViaResend({
        apiKey: config.resendApiKey,
        fromEnv: config.resendFromEmail,
        ownerEmailEnv: process.env.OWNER_ALERT_EMAIL,
        payload: validation.data,
      });

      if (!emailResult.ok) {
        res.status(502).json({ ok: false, error: 'Unable to send email at this time.' });
        return;
      }

      res.status(200).json({
        ok: true,
        requestId: validation.data.requestId,
        ...(emailResult.messageId ? { messageId: emailResult.messageId } : {}),
      });
    },
  );

  // API-only 404/405 for /send-book.
  app.all('/send-book', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
  });

  // Owner Review Portal auth routes (no customer data ever stored on server).
  const parseSmallJson = express.json({ limit: '4kb', strict: true });
  app.get('/api/owner/status', ownerAuth.handleStatus);
  app.post('/api/owner/claim', parseSmallJson, handleJsonParseError, ownerAuth.handleClaim);
  app.post('/api/owner/login', parseSmallJson, handleJsonParseError, ownerAuth.handleLogin);
  app.get('/api/owner/verify', ownerAuth.handleVerify);
  app.post('/api/owner/logout', ownerAuth.handleLogout);

  // Authenticated owner inbox for orders submitted to this server instance.
  app.get('/api/owner/orders', (req: Request, res: Response) => {
    if (!ownerAuth.isAuthorized(req)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }
    const config = getConfig();
    const configuredOwnerEmail = (process.env.OWNER_ALERT_EMAIL ?? '').trim();
    const resolvedRecipient = resolveRecipientEmail(process.env.OWNER_ALERT_EMAIL);
    const configuredFrom = (config.resendFromEmail ?? '').trim();
    res.status(200).json({
      ok: true,
      orders: orderStore.list(),
      mailConfig: {
        emailConfigured: Boolean(config.resendApiKey),
        fromConfigured: Boolean(configuredFrom),
        ownerEmailConfigured: Boolean(configuredOwnerEmail),
        recipientEmail: resolvedRecipient,
      },
    });
  });

  app.delete('/api/owner/orders/:orderRef', (req: Request, res: Response) => {
    if (!ownerAuth.isAuthorized(req)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }
    const rawRef = typeof req.params.orderRef === 'string' ? req.params.orderRef.trim() : '';
    if (!rawRef || rawRef.length > 120) {
      res.status(400).json({ ok: false, error: 'Invalid order reference.' });
      return;
    }
    const removed = orderStore.remove(rawRef);
    res.status(200).json({ ok: true, removed });
  });

  // Authenticated owner-only endpoint to email the finished book directly to the
  // paying customer once the owner confirms receipt of the $10 payment.
  const parseCustomerSendJson = express.json({ limit: '128kb', strict: true });
  app.post(
    '/api/owner/send-to-customer',
    enforceJsonContentType,
    parseCustomerSendJson,
    handleJsonParseError,
    async (req: Request, res: Response) => {
      if (!ownerAuth.isAuthorized(req)) {
        res.status(401).json({ ok: false, error: 'Unauthorized.' });
        return;
      }

      const decision = ownerCustomerSendLimiter.check('owner-customer-send');
      if (!decision.allowed) {
        if (decision.retryAfterSeconds) {
          res.setHeader('Retry-After', String(decision.retryAfterSeconds));
        }
        res.status(429).json({
          ok: false,
          error: `Please wait ${decision.retryAfterSeconds ?? 60}s before sending more customer emails.`,
        });
        return;
      }

      const validation = validateOwnerCustomerSendPayload(req.body);
      if (!validation.ok) {
        res.status(validation.status).json({ ok: false, error: validation.error });
        return;
      }

      const config = getConfig();
      if (!config.resendApiKey) {
        res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          error: 'RESEND_API_KEY is not configured on the server.',
        });
        return;
      }

      const result = await sendBookToCustomerViaResend({
        apiKey: config.resendApiKey,
        fromEnv: config.resendFromEmail,
        payload: validation.data,
      });

      if (!result.ok) {
        res.status(502).json({
          ok: false,
          orderRef: result.orderRef,
          error: result.error ?? 'Failed to email book to customer.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        orderRef: result.orderRef,
        messageId: result.messageId,
        recipientEmail: validation.data.recipientEmail,
      });
    },
  );

  // Authenticated owner-only Resend PDF diagnostic probe (bypasses Turnstile ONLY for verified owner session).
  app.post('/api/diagnostics/resend-pdf', async (req: Request, res: Response) => {
    if (!ownerAuth.isAuthorized(req)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }

    const decision = diagnosticLimiter.check('owner-diagnostic-global');
    if (!decision.allowed) {
      if (decision.retryAfterSeconds) {
        res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      }
      res.status(429).json({
        ok: false,
        error: `Please wait ${decision.retryAfterSeconds ?? 60}s before sending another diagnostic test.`,
      });
      return;
    }

    const config = getConfig();
    if (!config.resendApiKey) {
      res.status(503).json({
        ok: false,
        error: 'RESEND_API_KEY is not configured on the server.',
      });
      return;
    }

    const result = await sendOwnerDiagnosticPdfViaResend({
      apiKey: config.resendApiKey,
      fromEnv: config.resendFromEmail,
      ownerEmailEnv: process.env.OWNER_ALERT_EMAIL,
    });

    if (!result.ok) {
      res.status(502).json({
        ok: false,
        error: result.error ?? 'Failed to send diagnostic PDF email.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      id: result.messageId,
      recipient: result.recipient,
    });
  });

  // Public order submission: generates the personalized book server-side and emails it
  // ONLY to the owner (with customer's phone/email and WhatsApp reply link) so the owner
  // retains the book until the $10 payment agreement is completed.
  const parseOrderJson = express.json({ limit: '128kb', strict: true });
  app.post(
    '/api/orders/submit',
    enforceJsonContentType,
    parseOrderJson,
    handleJsonParseError,
    async (req: Request, res: Response) => {
      const clientIp = normalizeRemoteIp(req.ip) ?? 'unknown';
      const decision = orderSubmitLimiter.check(clientIp);
      if (!decision.allowed) {
        if (decision.retryAfterSeconds) {
          res.setHeader('Retry-After', String(decision.retryAfterSeconds));
        }
        res.status(429).json({
          ok: false,
          error: 'Too many order requests. Please wait a few minutes and try again.',
        });
        return;
      }

      const validation = validateOrderSubmitPayload(req.body);
      if (!validation.ok) {
        res.status(validation.status).json({ ok: false, error: validation.error });
        return;
      }

      const pkg = buildOwnerOrderPackage(validation.data);
      const submissionId = randomUUID();
      const savedAt = new Date().toISOString();
      const storeKey = orderStore.save(
        toStoredOwnerOrder(
          validation.data,
          pkg,
          { ok: false },
          { submissionId, submittedAt: savedAt },
        ),
      );

      const config = getConfig();
      if (!config.resendApiKey) {
        orderStore.updateEmailStatus(
          storeKey,
          false,
          'RESEND_API_KEY not configured on server',
        );
        res.status(200).json({
          ok: true,
          orderRef: pkg.orderRef,
          inboxSaved: true,
          emailDelivered: false,
          deliveredToOwner: false,
          emailCode: 'EMAIL_NOT_CONFIGURED',
          emailError: 'RESEND_API_KEY is not configured on the server.',
        });
        return;
      }

      const result = await sendCustomerOrderToOwnerViaResend({
        apiKey: config.resendApiKey,
        fromEnv: config.resendFromEmail,
        ownerEmailEnv: process.env.OWNER_ALERT_EMAIL,
        submissionId,
        payload: validation.data,
      });

      if (!result.ok) {
        orderStore.updateEmailStatus(storeKey, false, result.error);
        res.status(200).json({
          ok: true,
          orderRef: result.orderRef,
          inboxSaved: true,
          emailDelivered: false,
          deliveredToOwner: false,
          emailCode: 'EMAIL_SEND_FAILED',
          emailError: result.error ?? 'Failed to send email via Resend.',
        });
        return;
      }

      orderStore.updateEmailStatus(storeKey, true, result.messageId);
      res.status(200).json({
        ok: true,
        orderRef: result.orderRef,
        inboxSaved: true,
        emailDelivered: true,
        deliveredToOwner: true,
      });
    },
  );

  // Final safe error handler — never leak stack traces or request payloads.
  app.use((_err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (res.headersSent) {
      return;
    }
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  });

  return {
    app,
    hydrate: async () => {
      await Promise.all([orderStore.hydrate(), ownerAuth.hydrateSessions()]);
    },
    dispose: () => {
      rateLimiter.dispose();
      diagnosticLimiter.dispose();
      orderSubmitLimiter.dispose();
      ownerCustomerSendLimiter.dispose();
      ownerAuth.dispose();
      orderStore.dispose();
    },
  };
}

async function mountFrontend(app: express.Express) {
  const fs = await import('node:fs');
  const distDir = path.resolve(process.cwd(), 'dist');

  if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
    return;
  }

  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

const isDirectRun = process.argv[1]
  ? import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
  : false;

if (isDirectRun) {
  const port = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000;
  const { app, hydrate, dispose } = createApp();
  hydrate()
    .then(() => mountFrontend(app))
    .then(() => {
      const server = app.listen(port, '0.0.0.0', () => {
        console.log(`${SERVICE_NAME} listening on port ${port}`);
      });

      server.requestTimeout = 30_000;
      server.headersTimeout = 15_000;
      server.keepAliveTimeout = 65_000;

      const shutdown = () => {
        dispose();
        server.close(() => {
          process.exit(0);
        });
        setTimeout(() => process.exit(0), 5_000).unref();
      };

      process.on('SIGTERM', shutdown);
      process.on('SIGINT', shutdown);
    })
    .catch((err) => {
      console.error('Failed to start server:', err instanceof Error ? err.message : 'unknown');
      process.exit(1);
    });
}
