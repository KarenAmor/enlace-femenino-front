import { AnyAction, configureStore, Reducer } from '@reduxjs/toolkit';
import { Middleware } from 'redux';
import {setupListeners} from '@reduxjs/toolkit/query/react';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import {encryptTransform} from 'redux-persist-transform-encrypt';

import {sanitizedConfig} from '@/config';

import {IRootState, rootReducer} from './rootReducer';

const reducer = rootReducer as Reducer<IRootState, AnyAction>;

// Use a plain array for middleware to be compatible with current @reduxjs/toolkit types
const middleware: Middleware[] = [
  // Add middlewares here
];

const persistConfig = {
  key: 'root',
  storage: storage,
  blacklist: [
    // ignore for persist
  ],
  transforms: [
    encryptTransform({
      secretKey: sanitizedConfig.STORE_SECRET_KEY,
      onError: function (error) {
        throw Error(`${error}`);
      },
    }),
  ],
};

const persistedReducer = persistReducer<IRootState>(persistConfig, reducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(middleware),
});

setupListeners(store.dispatch);

const persistor = persistStore(store);

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export {store, persistor};
