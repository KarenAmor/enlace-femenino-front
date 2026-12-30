'use client';

import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from './store';
import {Provider} from 'react-redux';
import {Loader} from '@/shared/components/Loader';

export function StoreProviders({children}: {children: React.ReactNode}) {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loader />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
