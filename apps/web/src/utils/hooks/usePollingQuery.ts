import { useRef, useEffect, useState, useCallback } from "react";
import {
  Query,
  QueryKey,
  useQuery,
  UseQueryOptions,
} from "@tanstack/react-query";

type PollingOptions<T, TQueryKey extends QueryKey = QueryKey> = {
  queryKey: TQueryKey;
  queryFn: () => Promise<T>;

  /** Polling settings */
  interval?: number; // Polling interval
  maxPolls?: number;
  maxElapsedTime?: number; // Maximum time in seconds that the API can be polled
  stopCondition?: (data: T | undefined) => boolean;

  /** Retry on error with exponential backoff, since it's important to avoid repeatedly hitting the server when an error occurs. */
  retry?: number;
  retryDelay?: (attempt: number) => number;

  /** Enabling settings and other options of useQuery */
  enabled?: boolean;
  refetchOnWindowFocus?: boolean;
} & Omit<UseQueryOptions<T, Error, T, TQueryKey>, "queryKey" | "queryFn">;

export function usePollingQuery<T, TQueryKey extends QueryKey = QueryKey>({
  queryKey,
  queryFn,

  /** Polling settings */
  interval = 1000, // Every 1sec. request of the API.
  maxPolls = Infinity, // Maximum number of requests can be polled.
  maxElapsedTime = 60000, // When reached the maximum elapsed time in seconds, the polling will stop (Default: 60secs).
  stopCondition,

  /** Retry on error with exponential backoff, since it's important to avoid repeatedly hitting the server when an error occurs. */
  retry = 5,
  retryDelay = (attempt: number) => Math.min(1000 * 2 ** attempt, 30000),

  /** Enabling settings and other options of useQuery */
  enabled = true,
  refetchOnWindowFocus = false,
  ...options
}: PollingOptions<T, TQueryKey>) {
  const [pollingStopped, setPollingStopped] = useState(false);

  const pollCount = useRef(0);
  const startTime = useRef(Date.now());
  const previousEnabled = useRef(enabled);

  const reset = () => {
    pollCount.current = 0;
    startTime.current = 0;
    setPollingStopped(false);
  };

  const init = () => {
    reset();
    startTime.current = Date.now();
  };

  // Reset poll count on mount
  useEffect(() => {
    init();

    return () => {
      // reset when unmount
      reset();
    };
  }, []);

  // Reset poll count when enabling polling again
  useEffect(() => {
    if (enabled && !previousEnabled.current) {
      init();
    }
    previousEnabled.current = enabled;
  }, [enabled]);

  const queryResult = useQuery<T, Error, T, TQueryKey>({
    queryKey,
    queryFn,
    retry,
    retryDelay,
    enabled,
    refetchOnWindowFocus,
    refetchInterval: (query: Query<T, Error, T, TQueryKey>) => {
      const data = query.state.data;
      const elapsed = Date.now() - startTime.current;

      /** Stop condition of the polling */
      const isDisabled = !enabled;
      const reachedMaxPolls = pollCount.current >= maxPolls;
      const reachedMaxTime = elapsed >= maxElapsedTime;
      const stopConditionMet = stopCondition && data && stopCondition(data);

      if (isDisabled || reachedMaxPolls || reachedMaxTime || stopConditionMet) {
        setPollingStopped(true);
        return false;
      }

      /** Continue to poll */
      pollCount.current++;
      return interval;
    },
    ...options,
  });

  // Manual restart function
  const restartPolling = useCallback(() => {
    init();
    queryResult.refetch();
  }, [queryResult]);

  return { ...queryResult, pollingStopped, restartPolling };
}
