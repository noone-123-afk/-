import crypto from 'node:crypto';

interface WindowEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds?: number;
}

export class EphemeralRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly maxEntries: number;
  private readonly keySalt: Buffer;
  private readonly buckets = new Map<string, WindowEntry>();
  private readonly cleanupTimer: ReturnType<typeof setInterval>;

  constructor(options?: {
    maxRequests?: number;
    windowMs?: number;
    maxEntries?: number;
  }) {
    this.maxRequests = options?.maxRequests ?? 10;
    this.windowMs = options?.windowMs ?? 15 * 60 * 1000;
    this.maxEntries = options?.maxEntries ?? 10_000;
    this.keySalt = crypto.randomBytes(32);

    this.cleanupTimer = setInterval(() => {
      this.pruneExpired(Date.now());
    }, 5 * 60 * 1000);
    this.cleanupTimer.unref();
  }

  check(rawClientKey: string): RateLimitDecision {
    const now = Date.now();
    // Hash client IP with a per-boot ephemeral salt so raw IPs are never retained.
    const hashedKey = crypto
      .createHmac('sha256', this.keySalt)
      .update(rawClientKey || 'unknown')
      .digest('hex');

    const existing = this.buckets.get(hashedKey);
    if (!existing || existing.resetAt <= now) {
      if (this.buckets.size >= this.maxEntries) {
        this.pruneExpired(now);
        if (this.buckets.size >= this.maxEntries) {
          const oldestKey = this.buckets.keys().next().value;
          if (oldestKey !== undefined) {
            this.buckets.delete(oldestKey);
          }
        }
      }
      this.buckets.set(hashedKey, { count: 1, resetAt: now + this.windowMs });
      return { allowed: true };
    }

    if (existing.count >= this.maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      return { allowed: false, retryAfterSeconds };
    }

    existing.count += 1;
    return { allowed: true };
  }

  private pruneExpired(now: number): void {
    for (const [key, entry] of this.buckets) {
      if (entry.resetAt <= now) {
        this.buckets.delete(key);
      }
    }
  }

  dispose(): void {
    clearInterval(this.cleanupTimer);
    this.buckets.clear();
  }
}
