import { createContext, useContext, type ReactNode } from 'react';
import { RootStore } from './RootStore';

const StoreContext = createContext<RootStore | null>(null);

export interface StoreProviderProps {
  store?: RootStore;
  children: ReactNode;
}

const defaultRootStore = new RootStore();

export function StoreProvider({ store = defaultRootStore, children }: StoreProviderProps) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStores(): RootStore {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStores must be used within a StoreProvider');
  }
  return ctx;
}
