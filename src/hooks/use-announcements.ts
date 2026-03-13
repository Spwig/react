import { useQuery } from '@tanstack/react-query';
import type { Announcement, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** Fetch all currently active announcements. */
export function useAnnouncements(options?: SpwigQueryOptions<Announcement[]>) {
  const client = useSpwig();
  return useQuery<Announcement[], SpwigError>({
    queryKey: spwigKeys.announcements.active,
    queryFn: () => client.announcements.getActive(),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch a single announcement by ID. */
export function useAnnouncement(id: number, options?: SpwigQueryOptions<Announcement>) {
  const client = useSpwig();
  return useQuery<Announcement, SpwigError>({
    queryKey: spwigKeys.announcements.detail(id),
    queryFn: () => client.announcements.get(id),
    enabled: id > 0,
    ...options,
  });
}
