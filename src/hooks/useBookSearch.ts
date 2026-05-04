import { useCallback, useRef, useState } from 'react';
import { searchBooks, PAGE_SIZE, MAX_RESULT_PAGES } from '../api/openLibrary';
import { useCache } from '../cache';
import { useFetchController } from './useFetchController';
import type { BookSearchResult } from '../types';

export interface SearchPageResult {
  results: BookSearchResult[];
  totalResults: number;
  totalPages: number;
}

interface UseBookSearchResult {
  result: SearchPageResult | null;
  isLoading: boolean;
  isInternetConnectionSlow: boolean;
  error: boolean;
  page: number;
  fetchBooksList: (query: string) => void;
  goToPage: (page: number) => void;
}

export const useBookSearch = (): UseBookSearchResult => {
  const { state, dispatch } = useCache();
  const [result, setResult] = useState<SearchPageResult | null>(null);
  const [page, setPage] = useState(1);
  const queryRef = useRef('');
  const { isLoading, isInternetConnectionSlow, error, run } =
    useFetchController();

  const fetchPage = useCallback(
    (query: string, nextPage: number) => {
      const cacheKey = `${query}:${nextPage}`;
      const cached = state.searches[cacheKey];
      if (cached) {
        setResult({
          results: cached.results,
          totalResults: cached.numFound,
          totalPages: Math.min(Math.ceil(cached.numFound / PAGE_SIZE), MAX_RESULT_PAGES),
        });
        setPage(nextPage);
        return;
      }

      setPage(nextPage);
      run(
        signal => searchBooks(query, signal, nextPage),
        ({ docs, numFound }) => {
          setResult({
            results: docs,
            totalResults: numFound,
            totalPages: Math.min(Math.ceil(numFound / PAGE_SIZE), MAX_RESULT_PAGES),
          });
          dispatch({
            type: 'SET_SEARCH',
            key: cacheKey,
            data: { results: docs, numFound },
          });
        },
      );
    },
    [state.searches, dispatch, run],
  );

  const fetchBooksList = useCallback(
    (query: string) => {
      queryRef.current = query;
      fetchPage(query, 1);
    },
    [fetchPage],
  );

  const goToPage = useCallback(
    (nextPage: number) => {
      fetchPage(queryRef.current, nextPage);
    },
    [fetchPage],
  );

  return {
    result,
    isLoading,
    isInternetConnectionSlow,
    error,
    page,
    fetchBooksList,
    goToPage,
  };
};
