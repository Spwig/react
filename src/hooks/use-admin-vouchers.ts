import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AdminVoucher,
  VoucherCreateInput,
  AdminVoucherUsage,
  AdminGiftCard,
  GiftCardCreateInput,
  VoucherRestriction,
  BulkGenerateInput,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** List vouchers with optional filtering. */
export function useAdminVouchers(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminVoucher>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminVoucher>, SpwigError>({
    queryKey: spwigKeys.admin.vouchers.list(params),
    queryFn: () => client.admin.vouchers.list(params),
    ...options,
  });
}

/** Get a specific voucher. */
export function useAdminVoucher(id: number, options?: SpwigQueryOptions<AdminVoucher>) {
  const client = useSpwig();
  return useQuery<AdminVoucher, SpwigError>({
    queryKey: spwigKeys.admin.vouchers.detail(id),
    queryFn: () => client.admin.vouchers.get(id),
    ...options,
  });
}

/** Create a new voucher. */
export function useAdminCreateVoucher() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminVoucher, SpwigError, VoucherCreateInput>({
    mutationFn: (data) => client.admin.vouchers.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.vouchers.all });
    },
  });
}

/** Get usage stats for a voucher. */
export function useAdminVoucherUsageStats(id: number, options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: [...spwigKeys.admin.vouchers.detail(id), 'usage-stats'] as const,
    queryFn: () => client.admin.vouchers.getUsageStats(id),
    ...options,
  });
}

/** Bulk generate voucher codes. */
export function useAdminBulkGenerateVouchers() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<{ codes: string[]; count: number }, SpwigError, BulkGenerateInput>({
    mutationFn: (data) => client.admin.vouchers.bulkGenerate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.vouchers.all });
    },
  });
}

/** List voucher usage records. */
export function useAdminVoucherUsage(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminVoucherUsage>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminVoucherUsage>, SpwigError>({
    queryKey: spwigKeys.admin.vouchers.usage(params),
    queryFn: () => client.admin.vouchers.listUsage(params),
    ...options,
  });
}

/** List admin gift cards. */
export function useAdminGiftCards(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminGiftCard>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminGiftCard>, SpwigError>({
    queryKey: spwigKeys.admin.vouchers.giftCards.list(params),
    queryFn: () => client.admin.vouchers.giftCards.list(params),
    ...options,
  });
}

/** Get a specific admin gift card. */
export function useAdminGiftCard(id: number, options?: SpwigQueryOptions<AdminGiftCard>) {
  const client = useSpwig();
  return useQuery<AdminGiftCard, SpwigError>({
    queryKey: spwigKeys.admin.vouchers.giftCards.detail(id),
    queryFn: () => client.admin.vouchers.giftCards.get(id),
    ...options,
  });
}

/** Create a new gift card. */
export function useAdminCreateGiftCard() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminGiftCard, SpwigError, GiftCardCreateInput>({
    mutationFn: (data) => client.admin.vouchers.giftCards.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.vouchers.giftCards.all });
    },
  });
}

/** List voucher restrictions. */
export function useAdminVoucherRestrictions(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<VoucherRestriction>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<VoucherRestriction>, SpwigError>({
    queryKey: spwigKeys.admin.vouchers.restrictions(params),
    queryFn: () => client.admin.vouchers.listRestrictions(params),
    ...options,
  });
}
