import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AssistantController } from '@/core/adapters/in/controllers/AssistantController';
import type {
  AssistantSource,
  CountryCode,
  QueuedMessage,
} from '@/core/domain/model/assistant/AssistantModels';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  escalateToImf?: boolean;
  sources?: AssistantSource[];
  createdAt: string;
}

export interface AssistantState {
  country: CountryCode;
  isOffline: boolean;
  loading: boolean;
  error: string | null;
  messages: ChatMessage[];
  offlineQueue: QueuedMessage[];
}

const initialState: AssistantState = {
  country: 'CO',
  isOffline: false,
  loading: false,
  error: null,
  messages: [],
  offlineQueue: [],
};

export const askAssistant = createAsyncThunk(
  'assistant/ask',
  async ({ query, country, isOffline }: { query: string; country: CountryCode; isOffline: boolean }) => {
    const response = await AssistantController.ask(query, country, isOffline);
    return { query, response };
  }
);

const assistantSlice = createSlice({
  name: 'assistant',
  initialState,
  reducers: {
    hydrateAssistant(state) {
      state.country = AssistantController.getCountry();
      state.offlineQueue = AssistantController.loadQueue();
    },
    setCountry(state, action: PayloadAction<CountryCode>) {
      state.country = action.payload;
      AssistantController.saveCountry(action.payload);
    },
    setOffline(state, action: PayloadAction<boolean>) {
      state.isOffline = action.payload;
    },
    enqueueOfflineMessage(state, action: PayloadAction<string>) {
      state.offlineQueue = AssistantController.enqueueMessage(action.payload, state.country);
      state.messages.push({
        id: `u-${Date.now()}`,
        role: 'user',
        text: action.payload,
        createdAt: new Date().toISOString(),
      });
    },
    syncOfflineQueue(state) {
      state.offlineQueue = AssistantController.markQueueSynced();
    },
    clearMessages(state) {
      state.messages = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(askAssistant.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.messages.push({
          id: `u-${Date.now()}`,
          role: 'user',
          text: action.meta.arg.query,
          createdAt: new Date().toISOString(),
        });
      })
      .addCase(askAssistant.fulfilled, (state, action) => {
        state.loading = false;
        state.messages.push({
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: action.payload.response.reply,
          escalateToImf: action.payload.response.escalateToImf,
          sources: action.payload.response.sources,
          createdAt: new Date().toISOString(),
        });
      })
      .addCase(askAssistant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'No se pudo consultar al asistente.';
      });
  },
});

export const {
  hydrateAssistant,
  setCountry,
  setOffline,
  enqueueOfflineMessage,
  syncOfflineQueue,
  clearMessages,
} = assistantSlice.actions;

export default assistantSlice.reducer;