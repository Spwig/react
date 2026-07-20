import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  LoyaltyStatus,
  LoyaltyProgress,
  LoyaltyTier,
  LoyaltyReward,
  LoyaltyRedemption,
  LoyaltyHistoryEntry,
  EarningRule,
  LoyaltyBadge,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the customer's current loyalty status. */
export function useLoyaltyStatus(options?: SpwigQueryOptions<LoyaltyStatus>) {
  const client = useSpwig();
  return useQuery<LoyaltyStatus, SpwigError>({
    queryKey: spwigKeys.loyalty.status,
    queryFn: () => client.loyalty.getStatus(),
    ...options,
  });
}

/** Fetch loyalty progress towards next tier. */
export function useLoyaltyProgress(options?: SpwigQueryOptions<LoyaltyProgress>) {
  const client = useSpwig();
  return useQuery<LoyaltyProgress, SpwigError>({
    queryKey: spwigKeys.loyalty.progress,
    queryFn: () => client.loyalty.getProgress(),
    ...options,
  });
}

/** Fetch all loyalty tiers. */
export function useLoyaltyTiers(options?: SpwigQueryOptions<LoyaltyTier[]>) {
  const client = useSpwig();
  return useQuery<LoyaltyTier[], SpwigError>({
    queryKey: spwigKeys.loyalty.tiers,
    queryFn: () => client.loyalty.listTiers(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch available loyalty rewards. */
export function useLoyaltyRewards(options?: SpwigQueryOptions<LoyaltyReward[]>) {
  const client = useSpwig();
  return useQuery<LoyaltyReward[], SpwigError>({
    queryKey: spwigKeys.loyalty.rewards,
    queryFn: () => client.loyalty.listRewards(),
    ...options,
  });
}

/** Fetch loyalty points transaction history. */
export function useLoyaltyHistory(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<LoyaltyHistoryEntry>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<LoyaltyHistoryEntry>, SpwigError>({
    queryKey: spwigKeys.loyalty.history(params as Record<string, unknown>),
    queryFn: () => client.loyalty.getHistory(params),
    ...options,
  });
}

/** Fetch achievement badges. */
export function useLoyaltyBadges(options?: SpwigQueryOptions<LoyaltyBadge[]>) {
  const client = useSpwig();
  return useQuery<LoyaltyBadge[], SpwigError>({
    queryKey: spwigKeys.loyalty.badges,
    queryFn: () => client.loyalty.listBadges(),
    ...options,
  });
}

/** Fetch earning rules (how to earn points). */
export function useEarningRules(options?: SpwigQueryOptions<EarningRule[]>) {
  const client = useSpwig();
  return useQuery<EarningRule[], SpwigError>({
    queryKey: spwigKeys.loyalty.earningRules,
    queryFn: () => client.loyalty.listEarningRules(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Redeem a loyalty reward. */
export function useRedeemReward(options?: SpwigMutationOptions<LoyaltyRedemption, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  // BREAKING (2.0.0): takes the reward's uuid string. The numeric-id version
  // POSTed a read-only viewset and returned 405 on every call since it
  // shipped.
  return useMutation<LoyaltyRedemption, SpwigError, string>({
    mutationFn: (rewardUuid) => client.loyalty.redeemReward(rewardUuid),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.loyalty.all });
    },
    ...options,
  });
}

/** Fetch past loyalty reward redemptions. */
export function useLoyaltyRedemptions(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<LoyaltyRedemption>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<LoyaltyRedemption>, SpwigError>({
    queryKey: ['loyalty', 'redemptions', params ?? {}],
    queryFn: () => client.loyalty.listRedemptions(params),
    ...options,
  });
}
