import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  SubscriptionPlan,
  Subscription,
  CreateSubscriptionInput,
  SubscriptionSetupBundle,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch available subscription plans. */
export function useSubscriptionPlans(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<SubscriptionPlan>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<SubscriptionPlan>, SpwigError>({
    queryKey: spwigKeys.subscriptions.plans.list(params as Record<string, unknown>),
    queryFn: () => client.subscriptions.listPlans(params),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch a single subscription plan by UUID. */
export function useSubscriptionPlan(planId: string, options?: SpwigQueryOptions<SubscriptionPlan>) {
  const client = useSpwig();
  return useQuery<SubscriptionPlan, SpwigError>({
    queryKey: spwigKeys.subscriptions.plans.detail(planId),
    queryFn: () => client.subscriptions.getPlan(planId),
    enabled: !!planId,
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch the customer's subscriptions. */
export function useSubscriptions(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Subscription>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Subscription>, SpwigError>({
    queryKey: spwigKeys.subscriptions.mine.list(params as Record<string, unknown>),
    queryFn: () => client.subscriptions.list(params),
    ...options,
  });
}

/** Fetch a single subscription by UUID. */
export function useSubscription(id: string, options?: SpwigQueryOptions<Subscription>) {
  const client = useSpwig();
  return useQuery<Subscription, SpwigError>({
    queryKey: spwigKeys.subscriptions.mine.detail(id),
    queryFn: () => client.subscriptions.get(id),
    enabled: !!id,
    ...options,
  });
}

/** Create a new subscription. */
export function useCreateSubscription(options?: SpwigMutationOptions<Subscription, CreateSubscriptionInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Subscription, SpwigError, CreateSubscriptionInput>({
    mutationFn: (data) => client.subscriptions.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.subscriptions.mine.all });
    },
    ...options,
  });
}

/** Cancel a subscription. */
export function useCancelSubscription(
  options?: SpwigMutationOptions<void, { id: string; reason?: string }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { id: string; reason?: string }>({
    mutationFn: ({ id, reason }) => client.subscriptions.cancel(id, reason ? { reason } : undefined),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.subscriptions.mine.all });
    },
    ...options,
  });
}

/**
 * Begin provider-agnostic setup for a reusable subscription payment method
 * (Spwig 1.7.1). Pass the active payment provider account UUID; the returned
 * bundle says whether that provider supports subscriptions and carries the
 * client params to mint a PaymentToken, which you then bind to each subscription
 * cart line with `useAttachSubscriptionToken()`. Requires authentication.
 */
export function useBeginSubscriptionTokenSetup(
  options?: SpwigMutationOptions<SubscriptionSetupBundle, string>,
) {
  const client = useSpwig();
  return useMutation<SubscriptionSetupBundle, SpwigError, string>({
    mutationFn: (providerAccountId) => client.subscriptions.beginTokenSetup(providerAccountId),
    ...options,
  });
}
