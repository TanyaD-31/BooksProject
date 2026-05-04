import { useContext } from 'react';
import { CacheContext } from './CacheContext';

export const useCache = () => {
  return useContext(CacheContext);
};
