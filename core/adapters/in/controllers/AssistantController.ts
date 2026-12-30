import type { CountryCode } from '@/core/domain/model/assistant/AssistantModels';
import { AskAssistantUseCase } from '@/core/domain/usecases/assistant/AskAssistantUseCase';
import { AssistantRepository } from '@/core/adapters/out/http-client/AssistantRepository';
import { OfflineQueueRepository } from '@/core/adapters/out/local-storage/OfflineQueueRepository';

const assistantRepo = new AssistantRepository();
const offlineRepo = new OfflineQueueRepository();
const askUseCase = new AskAssistantUseCase(assistantRepo);

export const AssistantController = {
  ask(query: string, country: CountryCode, isOffline: boolean) {
    return askUseCase.execute(query, country, isOffline);
  },
  getCountry: () => offlineRepo.getCountry(),
  saveCountry: (country: CountryCode) => offlineRepo.saveCountry(country),
  loadQueue: () => offlineRepo.loadQueue(),
  enqueueMessage: (text: string, country: CountryCode) => offlineRepo.enqueue(text, country),
  markQueueSynced: () => offlineRepo.markAllSynced(),
};