import type { Language, LikertValue } from '../types/platform.ts';

export interface StoredOwnerOrder {
  orderRef: string;
  submittedAt: string;
  language: Language;
  fullName: string;
  customPhrase: string;
  deliveryMethod: 'whatsapp' | 'email';
  contactInfo: string;
  bookStartDate: string;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  answeredCount: number;
  topAxesLabel: string;
  safetyTriggered: boolean;
  emailDelivered: boolean;
  emailStatusNote?: string;
}

const MAX_STORED_ORDERS = 100;
const ORDER_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

/**
 * Bounded ephemeral in-memory inbox for submitted customer orders so the
 * authenticated owner can retrieve orders inside #owner even when email
 * delivery is not configured or temporarily fails.
 */
export class OwnerOrderStore {
  private readonly orders = new Map<string, { record: StoredOwnerOrder; createdAtMs: number }>();

  private pruneExpired(): void {
    const cutoff = Date.now() - ORDER_TTL_MS;
    for (const [key, entry] of this.orders) {
      if (entry.createdAtMs < cutoff) {
        this.orders.delete(key);
      }
    }
  }

  save(record: StoredOwnerOrder): void {
    this.pruneExpired();
    if (this.orders.has(record.orderRef)) {
      this.orders.delete(record.orderRef);
    } else if (this.orders.size >= MAX_STORED_ORDERS) {
      const oldestKey = this.orders.keys().next().value;
      if (oldestKey !== undefined) {
        this.orders.delete(oldestKey);
      }
    }
    this.orders.set(record.orderRef, { record, createdAtMs: Date.now() });
  }

  updateEmailStatus(orderRef: string, delivered: boolean, note?: string): void {
    const existing = this.orders.get(orderRef);
    if (!existing) return;
    existing.record = {
      ...existing.record,
      emailDelivered: delivered,
      emailStatusNote: note,
    };
  }

  list(): StoredOwnerOrder[] {
    this.pruneExpired();
    return Array.from(this.orders.values())
      .map((entry) => entry.record)
      .reverse();
  }

  remove(orderRef: string): boolean {
    return this.orders.delete(orderRef);
  }

  clear(): void {
    this.orders.clear();
  }
}
