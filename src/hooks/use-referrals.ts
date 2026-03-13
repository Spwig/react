import { useQuery, useMutation } from '@tanstack/react-query';
import type {
  ReferralProgram,
  ReferralDashboard,
  ReferralReward,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the referral program details. */
export function useReferralProgram(options?: SpwigQueryOptions<ReferralProgram>) {
  const client = useSpwig();
  return useQuery<ReferralProgram, SpwigError>({
    queryKey: spwigKeys.referrals.program,
    queryFn: () => client.referrals.getProgram(),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch the current user's referral dashboard. */
export function useMyReferrals(options?: SpwigQueryOptions<ReferralDashboard>) {
  const client = useSpwig();
  return useQuery<ReferralDashboard, SpwigError>({
    queryKey: spwigKeys.referrals.myReferrals,
    queryFn: () => client.referrals.getMyReferrals(),
    ...options,
  });
}

/** Fetch the current user's referral rewards. */
export function useReferralRewards(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<ReferralReward>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<ReferralReward>, SpwigError>({
    queryKey: spwigKeys.referrals.rewards(params as Record<string, unknown>),
    queryFn: () => client.referrals.listRewards(params),
    ...options,
  });
}

/** Track a referral link click. */
export function useTrackReferralClick(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, string>({
    mutationFn: (token) => client.referrals.trackClick(token),
    ...options,
  });
}
