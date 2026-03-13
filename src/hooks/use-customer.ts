import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CustomerDashboard,
  CustomerStats,
  CustomerInsights,
  DigitalProduct,
  DigitalLicense,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the customer dashboard overview. */
export function useCustomerDashboard(options?: SpwigQueryOptions<CustomerDashboard>) {
  const client = useSpwig();
  return useQuery<CustomerDashboard, SpwigError>({
    queryKey: spwigKeys.customer.dashboard,
    queryFn: () => client.customer.getDashboard(),
    ...options,
  });
}

/** Fetch customer statistics. */
export function useCustomerStats(options?: SpwigQueryOptions<CustomerStats>) {
  const client = useSpwig();
  return useQuery<CustomerStats, SpwigError>({
    queryKey: spwigKeys.customer.stats,
    queryFn: () => client.customer.getStats(),
    ...options,
  });
}

/** Fetch customer insights and preferences. */
export function useCustomerInsights(options?: SpwigQueryOptions<CustomerInsights>) {
  const client = useSpwig();
  return useQuery<CustomerInsights, SpwigError>({
    queryKey: spwigKeys.customer.insights,
    queryFn: () => client.customer.getInsights(),
    ...options,
  });
}

/** Fetch the customer's digital products. */
export function useDigitalProducts(options?: SpwigQueryOptions<DigitalProduct[]>) {
  const client = useSpwig();
  return useQuery<DigitalProduct[], SpwigError>({
    queryKey: spwigKeys.customer.digitalProducts,
    queryFn: () => client.customer.getDigitalProducts(),
    ...options,
  });
}

/** Get a temporary download link for a digital product. */
export function useDownloadLink(
  options?: SpwigMutationOptions<
    { download_url: string; expires_in_seconds: number; filename: string; file_size: string; downloads_remaining: number },
    number
  >,
) {
  const client = useSpwig();
  return useMutation<
    { download_url: string; expires_in_seconds: number; filename: string; file_size: string; downloads_remaining: number },
    SpwigError,
    number
  >({
    mutationFn: (id) => client.customer.getDownloadLink(id),
    ...options,
  });
}

/** Fetch the customer's digital product licenses. */
export function useLicenses(options?: SpwigQueryOptions<DigitalLicense[]>) {
  const client = useSpwig();
  return useQuery<DigitalLicense[], SpwigError>({
    queryKey: spwigKeys.customer.licenses,
    queryFn: () => client.customer.getLicenses(),
    ...options,
  });
}

/** Activate a digital product license. */
export function useActivateLicense(
  options?: SpwigMutationOptions<
    DigitalLicense,
    { id: number; data?: { device_identifier: string; device_name?: string; device_info?: Record<string, unknown> } }
  >,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<
    DigitalLicense,
    SpwigError,
    { id: number; data?: { device_identifier: string; device_name?: string; device_info?: Record<string, unknown> } }
  >({
    mutationFn: ({ id, data }) => client.customer.activateLicense(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.customer.licenses });
    },
    ...options,
  });
}

/** Deactivate a digital product license. */
export function useDeactivateLicense(
  options?: SpwigMutationOptions<DigitalLicense, { id: number; data?: { device_identifier: string } }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<DigitalLicense, SpwigError, { id: number; data?: { device_identifier: string } }>({
    mutationFn: ({ id, data }) => client.customer.deactivateLicense(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.customer.licenses });
    },
    ...options,
  });
}

/** Fetch the customer's favorite products. */
export function useCustomerFavorites(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.customer.favorites,
    queryFn: () => client.customer.getFavorites(),
    ...options,
  });
}

/** Fetch personalized product recommendations. */
export function useCustomerRecommendations(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.customer.recommendations,
    queryFn: () => client.customer.getRecommendations(),
    ...options,
  });
}

/** Fetch the customer's lifetime value. */
export function useLifetimeValue(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.customer.lifetimeValue,
    queryFn: () => client.customer.getLifetimeValue(),
    ...options,
  });
}

/** Fetch the customer's loyalty status (from customer module). */
export function useCustomerLoyaltyStatus(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.customer.loyaltyStatus,
    queryFn: () => client.customer.getLoyaltyStatus(),
    ...options,
  });
}

/** Fetch the customer's total savings. */
export function useCustomerSavings(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.customer.savings,
    queryFn: () => client.customer.getSavings(),
    ...options,
  });
}
