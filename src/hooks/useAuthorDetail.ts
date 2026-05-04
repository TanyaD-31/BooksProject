import { useCallback, useState } from 'react';
import { getAuthorDetail, getAuthorWorks } from '../api/openLibrary';
import { useCache } from '../cache';
import { useFetchController } from './useFetchController';
import type { AuthorDetail, AuthorWork } from '../types';

interface UseAuthorDetailResult {
  author: AuthorDetail | null;
  works: AuthorWork[];
  isLoading: boolean;
  isInternetConnectionSlow: boolean;
  error: boolean;
  fetchAuthorDetail: (authorKey: string) => void;
}

export const useAuthorDetail = (): UseAuthorDetailResult => {
  const { state, dispatch } = useCache();
  const [author, setAuthor] = useState<AuthorDetail | null>(null);
  const [works, setWorks] = useState<AuthorWork[]>([]);
  const { isLoading, isInternetConnectionSlow, error, run } =
    useFetchController();

  const fetchAuthorDetail = useCallback(
    (authorKey: string) => {
      const cached = state.authors[authorKey];
      if (cached) {
        setAuthor(cached.author);
        setWorks(cached.works);
        return;
      }

      run(
        async signal => {
          const [author, works] = await Promise.all([
            getAuthorDetail(authorKey, signal),
            getAuthorWorks(authorKey, signal).catch(() => [] as AuthorWork[]),
          ]);
          return { author, works };
        },
        ({ author, works }) => {
          setAuthor(author);
          setWorks(works);
          dispatch({
            type: 'SET_AUTHOR',
            key: authorKey,
            data: { author, works },
          });
        },
      );
    },
    [state.authors, dispatch, run],
  );

  return {
    author,
    works,
    isLoading,
    isInternetConnectionSlow,
    error,
    fetchAuthorDetail,
  };
};
