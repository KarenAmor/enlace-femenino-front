'use client';

import {StoreProviders} from '@/redux/store/provider';

type TProvidersProps = Readonly<{
  children: React.ReactNode;
}>;

export function AppProviders({children}: TProvidersProps) {
  return <StoreProviders>{children}</StoreProviders>;
}
