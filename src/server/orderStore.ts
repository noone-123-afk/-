import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Language, LikertValue, UserDemographics } from '../types/platform.ts';
import type { StoredChapter0Validity } from './validation.ts';

export interface StoredOwnerOrder {
  orderRef: string;
  submissionId?: string;
  submittedAt: string;
  language: Language;
  fullName: string;
  customPhrase: string;
  deliveryMethod: 'whatsapp' | 'email';
  contactInfo: string;
  bookStartDate: string;
  demographics?: UserDemographics;
  cohortMatrixVersion?: string;
  chapter0Validity?: StoredChapter0Validity;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  answeredCount: number;
  topAxesLabel: string;
  safetyTriggered: boolean;
  emailDelivered: boolean;
  emailStatusNote?: string;
}

export interface OrderPersistenceAdapter {
  loadAll?(): StoredOwnerOrder[] | Promise<StoredOwnerOrder[]>;
  upsert?(key: string, record: StoredOwnerOrder): void | Promise<void>;
  updateEmailStatus?(key: string, record: StoredOwnerOrder): void | Promise<void>;
  remove?(key: string): void | Promise<void>;
  clear?(): void | Promise<void>;
}

const MAX_STORED_ORDERS = 100;
const ORDER_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function runPersistenceTask(task: void | Promise<void> | undefined, label: string): void {
  if (!task || typeof (task as Promise<void>).then !== 'function') {
    return;
  }
  void (task as Promise<void>).catch(() => {
    console.warn(`Order persistence ${label} failed.`);
  });
}

function isValidStoredOrder(value: unknown): value is StoredOwnerOrder {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const obj = value as Partial<StoredOwnerOrder>;
  return (
    typeof obj.orderRef === 'string' &&
    obj.orderRef.length > 0 &&
    typeof obj.submittedAt === 'string' &&
    (obj.language === 'ar' || obj.language === 'en') &&
    (obj.deliveryMethod === 'whatsapp' || obj.deliveryMethod === 'email') &&
    typeof obj.contactInfo === 'string' &&
    typeof obj.answeredCount === 'number' &&
    typeof obj.emailDelivered === 'boolean'
  );
}

/**
 * Bounded in-memory inbox for submitted customer orders so the authenticated
 * owner can retrieve orders inside #owner even when email delivery is not
 * configured or temporarily fails. Supports an optional external persistence
 * adapter (KV / DB / encrypted file) while keeping memory as the default layer.
 */
export class OwnerOrderStore {
  private readonly orders = new Map<string, { record: StoredOwnerOrder; createdAtMs: number }>();
  private readonly adapter?: OrderPersistenceAdapter;

  constructor(adapter?: OrderPersistenceAdapter) {
    this.adapter = adapter;
  }

  private makeKey(record: StoredOwnerOrder): string {
    return record.submissionId ? `${record.orderRef}:${record.submissionId}` : record.orderRef;
  }

  private findKeyByRefOrKey(keyOrOrderRef: string): string | undefined {
    if (this.orders.has(keyOrOrderRef)) {
      return keyOrOrderRef;
    }
    let matchedKey: string | undefined;
    for (const [key, entry] of this.orders) {
      if (entry.record.orderRef === keyOrOrderRef) {
        matchedKey = key;
      }
    }
    return matchedKey;
  }

  private pruneExpired(): void {
    const cutoff = Date.now() - ORDER_TTL_MS;
    for (const [key, entry] of this.orders) {
      if (entry.createdAtMs < cutoff) {
        this.orders.delete(key);
        runPersistenceTask(this.adapter?.remove?.(key), 'prune');
      }
    }
  }

  async hydrate(): Promise<number> {
    if (!this.adapter?.loadAll) {
      return 0;
    }
    let loaded: StoredOwnerOrder[];
    try {
      loaded = await this.adapter.loadAll();
    } catch {
      console.warn('Order persistence loadAll failed.');
      return 0;
    }
    const cutoff = Date.now() - ORDER_TTL_MS;
    let restored = 0;
    for (const record of loaded) {
      if (!isValidStoredOrder(record)) continue;
      const parsedMs = Date.parse(record.submittedAt);
      const createdAtMs = Number.isFinite(parsedMs) ? parsedMs : Date.now();
      if (createdAtMs < cutoff) continue;
      const key = this.makeKey(record);
      if (this.orders.has(key)) continue;
      if (this.orders.size >= MAX_STORED_ORDERS) {
        const oldestKey = this.orders.keys().next().value;
        if (oldestKey !== undefined) {
          this.orders.delete(oldestKey);
        }
      }
      this.orders.set(key, { record, createdAtMs });
      restored += 1;
    }
    return restored;
  }

  save(record: StoredOwnerOrder): string {
    this.pruneExpired();
    const key = this.makeKey(record);
    if (this.orders.has(key)) {
      this.orders.delete(key);
    } else if (this.orders.size >= MAX_STORED_ORDERS) {
      const oldestKey = this.orders.keys().next().value;
      if (oldestKey !== undefined) {
        this.orders.delete(oldestKey);
        runPersistenceTask(this.adapter?.remove?.(oldestKey), 'evict');
      }
    }
    this.orders.set(key, { record, createdAtMs: Date.now() });
    runPersistenceTask(this.adapter?.upsert?.(key, record), 'upsert');
    return key;
  }

  updateEmailStatus(keyOrOrderRef: string, delivered: boolean, note?: string): void {
    const key = this.findKeyByRefOrKey(keyOrOrderRef);
    if (!key) return;
    const existing = this.orders.get(key);
    if (!existing) return;
    const updated: StoredOwnerOrder = {
      ...existing.record,
      emailDelivered: delivered,
      emailStatusNote: note,
    };
    existing.record = updated;
    if (this.adapter?.updateEmailStatus) {
      runPersistenceTask(this.adapter.updateEmailStatus(key, updated), 'updateEmailStatus');
    } else if (this.adapter?.upsert) {
      runPersistenceTask(this.adapter.upsert(key, updated), 'upsert');
    }
  }

  list(): StoredOwnerOrder[] {
    this.pruneExpired();
    return Array.from(this.orders.values())
      .map((entry) => entry.record)
      .reverse();
  }

  remove(keyOrOrderRef: string): boolean {
    const key = this.findKeyByRefOrKey(keyOrOrderRef);
    if (!key) return false;
    const deleted = this.orders.delete(key);
    if (deleted) {
      runPersistenceTask(this.adapter?.remove?.(key), 'remove');
    }
    return deleted;
  }

  clear(): void {
    this.orders.clear();
    runPersistenceTask(this.adapter?.clear?.(), 'clear');
  }

  /**
   * Clears in-memory state during graceful shutdown without wiping an
   * attached persistent backup store.
   */
  dispose(): void {
    this.orders.clear();
  }
}

/**
 * Optional AES-256-GCM encrypted file backup adapter for OwnerOrderStore.
 * Activated strictly when the caller provides a path and secret (min 16 chars).
 */
export function createEncryptedFileOrderAdapter(
  filePath: string,
  secretKey: string,
): OrderPersistenceAdapter {
  if (!secretKey || secretKey.length < 16) {
    throw new Error('Encrypted order store secret must be at least 16 characters.');
  }
  const resolvedPath = path.resolve(filePath);
  const derivedKey = crypto.scryptSync(secretKey, 'discover-yourself-orders-v1', 32);
  const snapshot = new Map<string, StoredOwnerOrder>();
  let writeChain: Promise<void> = Promise.resolve();

  const encrypt = (plaintext: string): Buffer => {
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', derivedKey, iv);
    const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv, tag, encrypted]);
  };

  const decrypt = (blob: Buffer): string => {
    if (blob.length < 28) {
      throw new Error('Invalid encrypted store payload.');
    }
    const iv = blob.subarray(0, 12);
    const tag = blob.subarray(12, 28);
    const data = blob.subarray(28);
    const decipher = crypto.createDecipheriv('aes-256-gcm', derivedKey, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
  };

  const flush = (): Promise<void> => {
    const serialized = JSON.stringify(Array.from(snapshot.entries()));
    writeChain = writeChain.then(async () => {
      await fs.promises.mkdir(path.dirname(resolvedPath), { recursive: true });
      const tmpPath = `${resolvedPath}.tmp`;
      const encrypted = encrypt(serialized);
      await fs.promises.writeFile(tmpPath, encrypted, { mode: 0o600 });
      await fs.promises.rename(tmpPath, resolvedPath);
    });
    return writeChain;
  };

  return {
    async loadAll(): Promise<StoredOwnerOrder[]> {
      try {
        const blob = await fs.promises.readFile(resolvedPath);
        const parsed = JSON.parse(decrypt(blob)) as unknown;
        if (!Array.isArray(parsed)) return [];
        snapshot.clear();
        const records: StoredOwnerOrder[] = [];
        for (const item of parsed) {
          if (
            Array.isArray(item) &&
            item.length === 2 &&
            typeof item[0] === 'string' &&
            isValidStoredOrder(item[1])
          ) {
            snapshot.set(item[0], item[1]);
            records.push(item[1]);
          }
        }
        return records;
      } catch (err) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: unknown }).code)
            : '';
        if (code !== 'ENOENT') {
          console.warn('Could not decrypt persisted orders file.');
        }
        return [];
      }
    },
    upsert(key: string, record: StoredOwnerOrder): Promise<void> {
      snapshot.set(key, record);
      return flush();
    },
    updateEmailStatus(key: string, record: StoredOwnerOrder): Promise<void> {
      snapshot.set(key, record);
      return flush();
    },
    remove(key: string): Promise<void> {
      snapshot.delete(key);
      return flush();
    },
    clear(): Promise<void> {
      snapshot.clear();
      return flush();
    },
  };
}
