import React, { createContext, useEffect, useReducer, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  CacheAction,
  CacheState,
  cacheReducer,
  initialCacheState,
} from './cacheReducer';

const CACHE_KEY = '@BooksProject/cache/v1';

interface CacheContextValue {
  state: CacheState;
  dispatch: React.Dispatch<CacheAction>;
  isHydrated: boolean;
}

export const CacheContext = createContext<CacheContextValue>({
  state: initialCacheState,
  dispatch: () => {},
  isHydrated: false,
});

export const CacheProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cacheReducer, initialCacheState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(CACHE_KEY)
      .then(raw => {
        if (raw) dispatch({ type: 'HYDRATE', state: JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(CACHE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, isHydrated]);

  return (
    <CacheContext.Provider value={{ state, dispatch, isHydrated }}>
      {children}
    </CacheContext.Provider>
  );
};
