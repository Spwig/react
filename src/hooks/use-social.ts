import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { ShareCounts, UserShare, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch share counts for a specific content object. */
export function useShareCounts(type: string, id: number, options?: SpwigQueryOptions<ShareCounts>) {
  const client = useSpwig();
  return useQuery<ShareCounts, SpwigError>({
    queryKey: spwigKeys.social.shareCounts(type, id),
    queryFn: () => client.social.getShareCounts(type, id),
    enabled: !!type && id > 0,
    ...options,
  });
}

/** Fetch the authenticated user's share history. */
export function useUserShares(
  options?: SpwigQueryOptions<{ total_shares: number; by_platform: Record<string, number>; recent_shares: UserShare[] }>,
) {
  const client = useSpwig();
  return useQuery<{ total_shares: number; by_platform: Record<string, number>; recent_shares: UserShare[] }, SpwigError>({
    queryKey: spwigKeys.social.userShares,
    queryFn: () => client.social.getUserShares(),
    ...options,
  });
}

/** Track a social share event. */
export function useTrackShare(
  options?: SpwigMutationOptions<
    { success: boolean; share_id: number; message: string },
    { content_type: string; object_id: number; platform: string; url: string }
  >,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<
    { success: boolean; share_id: number; message: string },
    SpwigError,
    { content_type: string; object_id: number; platform: string; url: string }
  >({
    mutationFn: (data) => client.social.trackShare(data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: spwigKeys.social.shareCounts(variables.content_type, variables.object_id),
      });
    },
    ...options,
  });
}
