import { useCallback, useEffect, useState } from "react";
import { getJson } from "../api/client";

interface Settled<T> {
  key: string;
  data?: T;
  error?: Error;
}

export interface FetchState<T> {
  data: T | undefined;
  error: Error | undefined;
  isLoading: boolean;
  retry: () => void;
}

/**
 * Loads JSON from the API. The result is stored together with the request it belongs to,
 * so a stale answer is never shown and "loading" needs no separate state.
 */
export function useFetch<T>(path: string): FetchState<T> {
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<Settled<T>>({ key: "" });
  const key = `${attempt} ${path}`;

  useEffect(() => {
    const controller = new AbortController();
    getJson<T>(path, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setSettled({ key, data });
      },
      (error: Error) => {
        if (!controller.signal.aborted) setSettled({ key, error });
      },
    );
    return () => controller.abort();
  }, [key, path]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);
  const isCurrent = settled.key === key;
  return {
    data: isCurrent ? settled.data : undefined,
    error: isCurrent ? settled.error : undefined,
    isLoading: !isCurrent,
    retry,
  };
}
