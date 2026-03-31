import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CurrencyListResponse,
  CurrencyUpdateInput,
  CurrencyReorderEntry,
  BulkCurrencyUpdate,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** List all currencies (including inactive). */
export function useAdminCurrencies(params?: { search?: string; active_only?: boolean }, options?: SpwigQueryOptions<CurrencyListResponse>) {
  const client = useSpwig();
  return useQuery<CurrencyListResponse, SpwigError>({
    queryKey: spwigKeys.admin.currencies.list(params),
    queryFn: () => client.admin.currencies.list(params),
    ...options,
  });
}

/** List only active currencies. */
export function useAdminActiveCurrencies(options?: SpwigQueryOptions<CurrencyListResponse>) {
  const client = useSpwig();
  return useQuery<CurrencyListResponse, SpwigError>({
    queryKey: spwigKeys.admin.currencies.active,
    queryFn: () => client.admin.currencies.listActive(),
    ...options,
  });
}

/** Activate currencies by their codes. */
export function useAdminActivateCurrencies() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string[]>({
    mutationFn: (codes) => client.admin.currencies.activate(codes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.currencies.all });
    },
  });
}

/** Deactivate currencies by their codes. */
export function useAdminDeactivateCurrencies() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string[]>({
    mutationFn: (codes) => client.admin.currencies.deactivate(codes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.currencies.all });
    },
  });
}

/** Reorder active currencies. */
export function useAdminReorderCurrencies() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, CurrencyReorderEntry[]>({
    mutationFn: (currencies) => client.admin.currencies.reorder(currencies),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.currencies.all });
    },
  });
}

/** Update a single currency's settings. */
export function useAdminUpdateCurrency() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { code: string; data: CurrencyUpdateInput }>({
    mutationFn: ({ code, data }) => client.admin.currencies.update(code, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.currencies.all });
    },
  });
}

/** Bulk update multiple currencies at once. */
export function useAdminBulkUpdateCurrencies() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, BulkCurrencyUpdate[]>({
    mutationFn: (currencies) => client.admin.currencies.bulkUpdate(currencies),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.currencies.all });
    },
  });
}
