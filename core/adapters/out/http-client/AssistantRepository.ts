import type { IAssistantRepository } from '../../../domain/interfaces/assistant/IAssistantRepository';
import type { AssistantResponse, CountryCode } from '../../../domain/model/assistant/AssistantModels';
import { requiresImfEscalation } from '../../../domain/model/assistant/ScopeGuard';

export class AssistantRepository implements IAssistantRepository {
  private readonly apiUrl = process.env.NEXT_PUBLIC_ASSISTANT_API_URL ?? '';
  private readonly useMock =
    process.env.NEXT_PUBLIC_USE_MOCK !== 'false' || !this.apiUrl;

  async ask(
    query: string,
    country: CountryCode,
    isOffline: boolean
  ): Promise<AssistantResponse> {
    const escalateToImf = requiresImfEscalation(query);

    if (this.useMock || isOffline) {
      return {
        reply: escalateToImf
          ? 'Como asistente educativa, no evalúo ni apruebo créditos; para tu solicitud te sugiero contactar a tu IMF local.'
          : 'Separa el dinero del negocio del gasto familiar y registra tus ventas y costos cada semana.',
        escalateToImf,
        sources: [
          {
            title: escalateToImf
              ? 'Lineamientos DSIK · Alcance educativo y derivación IMF'
              : 'Módulo 1 · Finanzas básicas MIPYME',
            country,
          },
        ],
      };
    }

    const res = await fetch(`${this.apiUrl}/assistant/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, country }),
    });

    if (!res.ok) {
      throw new Error(`Assistant API error: ${res.status}`);
    }

    return (await res.json()) as AssistantResponse;
  }
}
