import crypto from 'node:crypto';
import type { Request, Response } from 'express';
import { EphemeralRateLimiter } from './rateLimit.ts';

interface SessionRecord {
  expiresAt: number;
}

export interface PersistedOwnerSession {
  tokenHash: string;
  expiresAt: number;
}

export interface SessionPersistenceAdapter {
  loadAll?(): PersistedOwnerSession[] | Promise<PersistedOwnerSession[]>;
  save?(session: PersistedOwnerSession): void | Promise<void>;
  remove?(tokenHash: string): void | Promise<void>;
  clear?(): void | Promise<void>;
}

const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours
const MAX_SESSIONS = 200;

function runSessionTask(task: void | Promise<void> | undefined, label: string): void {
  if (!task || typeof (task as Promise<void>).then !== 'function') {
    return;
  }
  void (task as Promise<void>).catch(() => {
    console.warn(`Session persistence ${label} failed.`);
  });
}

export class OwnerAuthService {
  private readonly sessions = new Map<string, SessionRecord>();
  private readonly sessionStore?: SessionPersistenceAdapter;
  private readonly loginLimiter = new EphemeralRateLimiter({
    maxRequests: 8,
    windowMs: 15 * 60 * 1000,
  });
  private claimedPasswordHash: { salt: string; hash: string } | null = null;
  private readonly cleanupTimer: ReturnType<typeof setInterval>;

  constructor(options?: { sessionStore?: SessionPersistenceAdapter }) {
    this.sessionStore = options?.sessionStore;
    this.cleanupTimer = setInterval(() => {
      const now = Date.now();
      for (const [tokenHash, rec] of this.sessions) {
        if (rec.expiresAt <= now) {
          this.sessions.delete(tokenHash);
          runSessionTask(this.sessionStore?.remove?.(tokenHash), 'prune');
        }
      }
    }, 10 * 60 * 1000);
    this.cleanupTimer.unref();
  }

  async hydrateSessions(): Promise<number> {
    if (!this.sessionStore?.loadAll) {
      return 0;
    }
    let loaded: PersistedOwnerSession[];
    try {
      loaded = await this.sessionStore.loadAll();
    } catch {
      console.warn('Session persistence loadAll failed.');
      return 0;
    }
    const now = Date.now();
    let restored = 0;
    for (const entry of loaded) {
      if (
        !entry ||
        typeof entry.tokenHash !== 'string' ||
        entry.tokenHash.length !== 64 ||
        typeof entry.expiresAt !== 'number' ||
        entry.expiresAt <= now
      ) {
        continue;
      }
      if (this.sessions.size >= MAX_SESSIONS) break;
      this.sessions.set(entry.tokenHash, { expiresAt: entry.expiresAt });
      restored += 1;
    }
    return restored;
  }

  private getEnvPasscode(): string {
    return (process.env.OWNER_REVIEW_PASSCODE ?? '').trim();
  }

  isConfigured(): boolean {
    return this.getEnvPasscode().length > 0 || this.claimedPasswordHash !== null;
  }

  isEnvManaged(): boolean {
    return this.getEnvPasscode().length > 0;
  }

  private hashWithScrypt(passcode: string, saltHex: string): Buffer {
    return crypto.scryptSync(passcode, Buffer.from(saltHex, 'hex'), 64);
  }

  private timingSafeTextMatch(candidate: string, expected: string): boolean {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(expected).digest();
    return crypto.timingSafeEqual(a, b);
  }

  private verifyPassword(passcode: string): boolean {
    const envPasscode = this.getEnvPasscode();
    // Configured process.env passcode always overrides any in-memory claimed fallback.
    if (envPasscode.length > 0) {
      return this.timingSafeTextMatch(passcode, envPasscode);
    }
    if (!this.claimedPasswordHash) {
      return false;
    }
    const candidateHash = this.hashWithScrypt(
      passcode,
      this.claimedPasswordHash.salt,
    );
    const storedHash = Buffer.from(this.claimedPasswordHash.hash, 'hex');
    if (candidateHash.length !== storedHash.length) {
      return false;
    }
    return crypto.timingSafeEqual(candidateHash, storedHash);
  }

  private hashSessionToken(token: string): string {
    return crypto.createHash('sha256').update(token, 'utf8').digest('hex');
  }

  private createSession(): string {
    const now = Date.now();
    if (this.sessions.size >= MAX_SESSIONS) {
      const oldest = this.sessions.keys().next().value;
      if (oldest !== undefined) {
        this.sessions.delete(oldest);
        runSessionTask(this.sessionStore?.remove?.(oldest), 'evict');
      }
    }
    const token = crypto.randomBytes(32).toString('hex');
    const tokenHash = this.hashSessionToken(token);
    const expiresAt = now + SESSION_TTL_MS;
    this.sessions.set(tokenHash, { expiresAt });
    runSessionTask(this.sessionStore?.save?.({ tokenHash, expiresAt }), 'save');
    return token;
  }

  private extractBearerToken(req: Request): string | null {
    const auth = req.headers.authorization;
    if (!auth || typeof auth !== 'string') {
      return null;
    }
    if (!auth.startsWith('Bearer ')) {
      return null;
    }
    const token = auth.slice(7).trim();
    return token.length >= 32 && token.length <= 128 ? token : null;
  }

  isAuthorized(req: Request): boolean {
    const token = this.extractBearerToken(req);
    if (!token) {
      return false;
    }
    const tokenHash = this.hashSessionToken(token);
    const rec = this.sessions.get(tokenHash);
    if (!rec) {
      return false;
    }
    if (rec.expiresAt <= Date.now()) {
      this.sessions.delete(tokenHash);
      runSessionTask(this.sessionStore?.remove?.(tokenHash), 'expire');
      return false;
    }
    return true;
  }

  private normalizeIp(rawIp: string | undefined): string {
    const trimmed = (rawIp ?? 'unknown').trim().slice(0, 64);
    if (!trimmed) return 'unknown';
    return trimmed.startsWith('::ffff:') ? trimmed.slice(7) : trimmed;
  }

  private resolveClientIp(req: Request): string {
    const forwarded = req.headers?.['x-forwarded-for'];
    const rawForwarded = Array.isArray(forwarded) ? forwarded[0] : forwarded;
    const firstForwarded =
      typeof rawForwarded === 'string'
        ? rawForwarded.split(',')[0]?.trim() ?? ''
        : '';
    const safeForwarded = /^[A-Fa-f0-9.:]{3,45}$/.test(firstForwarded)
      ? firstForwarded
      : '';
    const trustProxyEnabled = Boolean(req.app?.get?.('trust proxy'));
    // When Express trust proxy is enabled, req.ip is parsed safely from the right
    // hop so clients cannot spoof X-Forwarded-For to bypass login rate limiting.
    if (trustProxyEnabled && req.ip) {
      return this.normalizeIp(req.ip);
    }
    return this.normalizeIp(req.ip || safeForwarded || 'unknown');
  }

  private isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  }

  handleStatus = (_req: Request, res: Response): void => {
    res.status(200).json({
      ok: true,
      configured: this.isConfigured(),
      envManaged: this.isEnvManaged(),
      claimAllowed: !this.isConfigured() && !this.isProduction(),
    });
  };

  handleClaim = (req: Request, res: Response): void => {
    if (this.isProduction() && !this.isEnvManaged()) {
      res.status(503).json({
        ok: false,
        error: 'OWNER_REVIEW_PASSCODE must be configured in production environment.',
      });
      return;
    }
    if (this.isConfigured()) {
      res.status(409).json({ ok: false, error: 'Owner passcode is already configured.' });
      return;
    }
    const body = req.body as { passcode?: unknown } | undefined;
    const passcode = typeof body?.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({
        ok: false,
        error: 'Passcode must be between 8 and 128 characters.',
      });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = this.hashWithScrypt(passcode, salt).toString('hex');
    this.claimedPasswordHash = { salt, hash };
    const token = this.createSession();
    res.status(201).json({ ok: true, token });
  };

  handleLogin = (req: Request, res: Response): void => {
    const ip = this.resolveClientIp(req);
    const limit = this.loginLimiter.check(ip);
    if (!limit.allowed) {
      if (limit.retryAfterSeconds) {
        res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      }
      res.status(429).json({ ok: false, error: 'Too many attempts. Try again later.' });
      return;
    }
    if (!this.isConfigured()) {
      res.status(this.isProduction() ? 503 : 409).json({
        ok: false,
        error: 'Owner passcode is not set up yet.',
      });
      return;
    }
    const body = req.body as { passcode?: unknown } | undefined;
    const passcode = typeof body?.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode || !this.verifyPassword(passcode)) {
      res.status(401).json({ ok: false, error: 'Invalid passcode.' });
      return;
    }
    const token = this.createSession();
    res.status(200).json({ ok: true, token });
  };

  handleVerify = (req: Request, res: Response): void => {
    if (!this.isAuthorized(req)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }
    res.status(200).json({ ok: true });
  };

  handleLogout = (req: Request, res: Response): void => {
    const token = this.extractBearerToken(req);
    if (token) {
      const tokenHash = this.hashSessionToken(token);
      this.sessions.delete(tokenHash);
      runSessionTask(this.sessionStore?.remove?.(tokenHash), 'logout');
    }
    res.status(200).json({ ok: true });
  };

  dispose(): void {
    clearInterval(this.cleanupTimer);
    this.loginLimiter.dispose();
    this.sessions.clear();
  }
}
