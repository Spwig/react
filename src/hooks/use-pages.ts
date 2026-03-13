import { useQuery } from '@tanstack/react-query';
import type { Page, LegalPages, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** Fetch all legal pages (terms, privacy, etc.). */
export function useLegalPages(options?: SpwigQueryOptions<LegalPages>) {
  const client = useSpwig();
  return useQuery<LegalPages, SpwigError>({
    queryKey: spwigKeys.pages.legal,
    queryFn: () => client.pages.getLegal(),
    staleTime: Infinity,
    ...options,
  });
}

/** Fetch a page by its type. */
export function usePageByType(type: string, options?: SpwigQueryOptions<Page>) {
  const client = useSpwig();
  return useQuery<Page, SpwigError>({
    queryKey: spwigKeys.pages.byType(type),
    queryFn: () => client.pages.getByType(type),
    staleTime: 5 * 60_000,
    enabled: !!type,
    ...options,
  });
}

/** Fetch a page by its slug. */
export function usePageBySlug(slug: string, options?: SpwigQueryOptions<Page>) {
  const client = useSpwig();
  return useQuery<Page, SpwigError>({
    queryKey: spwigKeys.pages.bySlug(slug),
    queryFn: () => client.pages.getBySlug(slug),
    staleTime: 5 * 60_000,
    enabled: !!slug,
    ...options,
  });
}
