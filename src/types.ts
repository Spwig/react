import type {
  UseQueryOptions,
  UseMutationOptions,
  UseInfiniteQueryOptions,
} from '@tanstack/react-query';
import type { SpwigError } from '@spwig/sdk';

/** Query options with queryKey and queryFn omitted (we provide those). */
export type SpwigQueryOptions<TData, TError = SpwigError> =
  Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>;

/** Mutation options with mutationFn omitted (we provide that). */
export type SpwigMutationOptions<TData, TVariables, TError = SpwigError> =
  Omit<UseMutationOptions<TData, TError, TVariables>, 'mutationFn'>;

/** Infinite query options with queryKey, queryFn, initialPageParam, and getNextPageParam omitted. */
export type SpwigInfiniteQueryOptions<TData, TError = SpwigError> =
  Omit<
    UseInfiniteQueryOptions<TData, TError, TData, readonly unknown[], number>,
    'queryKey' | 'queryFn' | 'initialPageParam' | 'getNextPageParam'
  >;
