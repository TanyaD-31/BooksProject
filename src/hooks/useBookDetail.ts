import { useCallback, useState } from 'react';
import { getBookDetail } from '../api/openLibrary';
import { useCache } from '../cache';
import { useFetchController } from './useFetchController';
import type { BookDetail } from '../types';

interface UseBookDetailResult {
  detail: BookDetail | null;
  isLoading: boolean;
  isInternetConnectionSlow: boolean;
  error: boolean;
  fetchBookDetail: (bookKey: string) => void;
}

export const useBookDetail = (): UseBookDetailResult => {
  const { state, dispatch } = useCache();
  const [detail, setDetail] = useState<BookDetail | null>(null);
  const { isLoading, isInternetConnectionSlow, error, run } =
    useFetchController();

  const fetchBookDetail = useCallback(
    (bookKey: string) => {
      const cached = state.books[bookKey];
      if (cached) {
        setDetail(cached);
        return;
      }

      run(
        signal => getBookDetail(bookKey, signal),
        data => {
          setDetail(data);
          dispatch({ type: 'SET_BOOK', key: bookKey, data });
        },
      );
    },
    [state.books, dispatch, run],
  );

  return { detail, isLoading, isInternetConnectionSlow, error, fetchBookDetail };
};
