import { useQuery, useMutation } from '@tanstack/react-query';
import type {
  SearchResult,
  AutocompleteSuggestion,
  TrendingSearch,
  SearchParams,
  SearchSettings,
  SearchEngine,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Perform a full-text search. Only executes when `q` has 2+ characters. */
export function useSearch(params: SearchParams, options?: SpwigQueryOptions<PaginatedResponse<SearchResult>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<SearchResult>, SpwigError>({
    queryKey: spwigKeys.search.results(params as Record<string, unknown>),
    queryFn: () => client.search.search(params),
    enabled: (params.q?.length ?? 0) >= 2,
    ...options,
  });
}

/** Get autocomplete suggestions as the user types. Only executes when query has 2+ characters. */
export function useAutocomplete(query: string, options?: SpwigQueryOptions<AutocompleteSuggestion[]>) {
  const client = useSpwig();
  return useQuery<AutocompleteSuggestion[], SpwigError>({
    queryKey: spwigKeys.search.autocomplete(query),
    queryFn: () => client.search.autocomplete(query),
    enabled: query.length >= 2,
    staleTime: 10_000,
    ...options,
  });
}

/** Get trending search terms. */
export function useTrending(options?: SpwigQueryOptions<TrendingSearch[]>) {
  const client = useSpwig();
  return useQuery<TrendingSearch[], SpwigError>({
    queryKey: spwigKeys.search.trending,
    queryFn: () => client.search.trending(),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Track a search result click for analytics. */
export function useTrackSearchClick(
  options?: SpwigMutationOptions<void, { query: string; result_id: number; result_type: string }>,
) {
  const client = useSpwig();
  return useMutation<void, SpwigError, { query: string; result_id: number; result_type: string }>({
    mutationFn: (data) => client.search.trackClick(data),
    ...options,
  });
}

/** Get search configuration settings. */
export function useSearchSettings(options?: SpwigQueryOptions<SearchSettings>) {
  const client = useSpwig();
  return useQuery<SearchSettings, SpwigError>({
    queryKey: spwigKeys.search.settings,
    queryFn: () => client.search.getSettings(),
    staleTime: Infinity,
    ...options,
  });
}

/** Get spelling/correction suggestions for a query. */
export function useSearchCorrections(query: string, options?: SpwigQueryOptions<string[]>) {
  const client = useSpwig();
  return useQuery<string[], SpwigError>({
    queryKey: spwigKeys.search.corrections(query),
    queryFn: () => client.search.suggestCorrections(query),
    enabled: query.length >= 2,
    staleTime: 30_000,
    ...options,
  });
}

/** List available search engines. */
export function useSearchEngines(options?: SpwigQueryOptions<SearchEngine[]>) {
  const client = useSpwig();
  return useQuery<SearchEngine[], SpwigError>({
    queryKey: spwigKeys.search.engines,
    queryFn: () => client.search.getEngines(),
    staleTime: Infinity,
    ...options,
  });
}
