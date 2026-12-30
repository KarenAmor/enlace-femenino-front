import { AnyAction, configureStore, Reducer } from '@reduxjs/toolkit';
import { Middleware } from 'redux';
import { setupListeners } from '@reduxjs/toolkit/query/react';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  Storage,
} from 'redux-persist';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';
import { encryptTransform } from 'redux-persist-transform-encrypt';

import { sanitizedConfig } from '@/config';
import { IRootState, rootReducer } from './rootReducer';

const reducer = rootReducer as Reducer<IRootState, AnyAction>;

const middleware: Middleware[] = [];

const createNoopStorage = (): Storage => ({
  getItem: async () => null,
  setItem: async (_key, value) => value,
  removeItem: async () => {},
});

const isClient = typeof window !== 'undefined';
const storage: Storage = isClient
  ? createWebStorage('local')
  : createNoopStorage();

const transforms =
  isClient && sanitizedConfig.STORE_SECRET_KEY
    ? [
        encryptTransform({
          secretKey: sanitizedConfig.STORE_SECRET_KEY,
          onError: (error) => {
            // eslint-disable-next-line no-console
            console.error('[redux-persist encryptTransform]', error);
          },
        }),
      ]
    : [];

const persistConfig = {
  key: 'root',
  storage,
  blacklist: [],
  transforms,
};

const persistedReducer = persistReducer(persistConfig, reducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(middleware),
});

setupListeners(store.dispatch);

const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export { store, persistor };