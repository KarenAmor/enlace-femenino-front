import type { IOfflineQueueRepository } from '../../../domain/interfaces/offline/IOfflineQueueRepository';
import type { CountryCode, QueuedMessage } from '../../../domain/model/assistant/AssistantModels';

const QUEUE_KEY = 'ef_offline_queue_v1';
const COUNTRY_KEY = 'ef_country_v1';
const VALID_COUNTRIES: CountryCode[] = ['CO', 'MX', 'BO', 'EC', 'CU'];

export class OfflineQueueRepository implements IOfflineQueueRepository {
  getCountry(): CountryCode {
    if (typeof window === 'undefined') return 'CO';
    const raw = window.localStorage.getItem(COUNTRY_KEY) as CountryCode | null;
    return raw && VALID_COUNTRIES.includes(raw) ? raw : 'CO';
  }

  saveCountry(country: CountryCode): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(COUNTRY_KEY, country);
  }

  loadQueue(): QueuedMessage[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(QUEUE_KEY);
      return raw ? (JSON.parse(raw) as QueuedMessage[]) : [];
    } catch {
      return [];
    }
  }

  enqueue(text: string, country: CountryCode): QueuedMessage[] {
    const next: QueuedMessage[] = [
      ...this.loadQueue(),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text,
        country,
        createdAt: new Date().toISOString(),
        synced: false,
      },
    ];
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(QUEUE_KEY, JSON.stringify(next));
    }
    return next;
  }

  markAllSynced(): QueuedMessage[] {
    const next = this.loadQueue().map((item) => ({ ...item, synced: true }));
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(QUEUE_KEY, JSON.stringify(next));
    }
    return next;
  }
}
