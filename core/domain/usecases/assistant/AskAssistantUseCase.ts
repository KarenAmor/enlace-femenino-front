import type { IAssistantRepository } from '../../interfaces/assistant/IAssistantRepository';
import type { AssistantResponse, CountryCode } from '../../model/assistant/AssistantModels';
import { requiresImfEscalation } from '../../model/assistant/ScopeGuard';

export class AskAssistantUseCase {
  constructor(private readonly repository: IAssistantRepository) {}

  async execute(
    query: string,
    country: CountryCode,
    isOffline: boolean
  ): Promise<AssistantResponse> {
    const cleanQuery = query.trim();
    const escalateByGuard = requiresImfEscalation(cleanQuery);
    const response = await this.repository.ask(cleanQuery, country, isOffline);

    return {
      ...response,
      escalateToImf: response.escalateToImf || escalateByGuard,
    };
  }
}