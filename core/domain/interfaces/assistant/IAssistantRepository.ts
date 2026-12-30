import type { AssistantResponse, CountryCode } from '../../model/assistant/AssistantModels';

export interface IAssistantRepository {
  ask(query: string, country: CountryCode, isOffline: boolean): Promise<AssistantResponse>;
}