import { useQuery } from '@tanstack/react-query';
import type { RecentlyViewedItem, PaginatedResponse, PaginationParams, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** Fetch recently viewed products. */
export function useRecentlyViewed(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<RecentlyViewedItem>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<RecentlyViewedItem>, SpwigError>({
    queryKey: spwigKeys.recentlyViewed.list(params as Record<string, unknown>),
    queryFn: () => client.recentlyViewed.list(params),
    ...options,
  });
}
