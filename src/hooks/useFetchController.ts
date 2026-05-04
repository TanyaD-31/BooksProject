import { useCallback, useEffect, useRef, useState } from 'react';
import { SLOW_LOAD_MS } from '../constants/app';

export interface FetchController {
  isLoading: boolean;
  isInternetConnectionSlow: boolean;
  error: boolean;
  run: <T>(
    factory: (signal: AbortSignal) => Promise<T>,
    onSuccess: (data: T) => void,
  ) => void;
}

export const useFetchController = (): FetchController => {
  const [isLoading, setIsLoading] = useState(false);
  const [isInternetConnectionSlow, setIsInternetConnectionSlow] =
    useState(false);
  const [error, setError] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const slowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = useCallback((): AbortController => {
    abortRef.current?.abort();
    if (slowTimerRef.current) clearTimeout(slowTimerRef.current);

    const controller = new AbortController();
    abortRef.current = controller;
    setIsLoading(true);
    setError(false);
    setIsInternetConnectionSlow(false);

    slowTimerRef.current = setTimeout(
      () => setIsInternetConnectionSlow(true),
      SLOW_LOAD_MS,
    );

    return controller;
  }, []);

  const finish = useCallback((controller: AbortController) => {
    if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
    if (!controller.signal.aborted) {
      setIsLoading(false);
      setIsInternetConnectionSlow(false);
    }
  }, []);

  const onError = useCallback((err: unknown) => {
    if ((err as Error)?.name !== 'AbortError') setError(true);
  }, []);

  const run = useCallback(
    <T>(
      factory: (signal: AbortSignal) => Promise<T>,
      onSuccess: (data: T) => void,
    ) => {
      const controller = start();
      factory(controller.signal)
        .then(onSuccess)
        .catch(onError)
        .finally(() => finish(controller));
    },
    [start, finish, onError],
  );

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
    };
  }, []);

  return { isLoading, isInternetConnectionSlow, error, run };
};
