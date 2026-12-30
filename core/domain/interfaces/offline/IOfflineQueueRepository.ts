import type { CountryCode, QueuedMessage } from '../../model/assistant/AssistantModels';

export interface IOfflineQueueRepository {
  getCountry(): CountryCode;
  saveCountry(country: CountryCode): void;
  loadQueue(): QueuedMessage[];
  enqueue(text: string, country: CountryCode): QueuedMessage[];
  markAllSynced(): QueuedMessage[];
}