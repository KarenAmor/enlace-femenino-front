export type CountryCode = 'CO' | 'MX' | 'BO' | 'EC' | 'CU';

export interface AssistantSource {
  title: string;
  country?: CountryCode;
  section?: string;
}

export interface AssistantResponse {
  reply: string;
  escalateToImf: boolean;
  sources: AssistantSource[];
}

export interface QueuedMessage {
  id: string;
  text: string;
  country: CountryCode;
  createdAt: string;
  synced: boolean;
}