import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  Voucher,
  VoucherValidationResult,
  GiftCard,
  GiftCardBalance,
  GiftCardRedemption,
  CartAppliedVoucher,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** Validate a voucher code, optionally against a cart total. */
export function useValidateVoucher() {
  const client = useSpwig();
  return useMutation<VoucherValidationResult, SpwigError, { code: string; cartTotal?: string }>({
    mutationFn: ({ code, cartTotal }) => client.vouchers.validate(code, cartTotal),
  });
}

/** Fetch a specific voucher by ID. */
export function useVoucher(id: number, options?: SpwigQueryOptions<Voucher>) {
  const client = useSpwig();
  return useQuery<Voucher, SpwigError>({
    queryKey: spwigKeys.vouchers.detail(id),
    queryFn: () => client.vouchers.get(id),
    ...options,
  });
}

/** List vouchers available to the current customer. */
export function useVouchers(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<Voucher>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Voucher>, SpwigError>({
    queryKey: spwigKeys.vouchers.list(params),
    queryFn: () => client.vouchers.list(params),
    ...options,
  });
}

/** Check a gift card balance by code. */
export function useCheckGiftCardBalance() {
  const client = useSpwig();
  return useMutation<GiftCardBalance, SpwigError, string>({
    mutationFn: (code) => client.vouchers.giftCards.checkBalance(code),
  });
}

/** List the customer's gift cards. */
export function useGiftCards(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<GiftCard>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<GiftCard>, SpwigError>({
    queryKey: spwigKeys.vouchers.giftCards.list(params),
    queryFn: () => client.vouchers.giftCards.list(params),
    ...options,
  });
}

/** Get a specific gift card. */
export function useGiftCard(id: number, options?: SpwigQueryOptions<GiftCard>) {
  const client = useSpwig();
  return useQuery<GiftCard, SpwigError>({
    queryKey: spwigKeys.vouchers.giftCards.detail(id),
    queryFn: () => client.vouchers.giftCards.get(id),
    ...options,
  });
}

/** Redeem a gift card. */
export function useRedeemGiftCard() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<GiftCardRedemption, SpwigError, number>({
    mutationFn: (id) => client.vouchers.giftCards.redeem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.vouchers.giftCards.all });
    },
  });
}

/** Get vouchers currently applied to the cart. */
export function useAppliedVouchers(options?: SpwigQueryOptions<CartAppliedVoucher[]>) {
  const client = useSpwig();
  return useQuery<CartAppliedVoucher[], SpwigError>({
    queryKey: spwigKeys.vouchers.applied,
    queryFn: () => client.vouchers.getApplied(),
    ...options,
  });
}

/** Check eligibility of a voucher for the current cart. */
export function useCheckVoucherEligibility() {
  const client = useSpwig();
  return useMutation<{ eligible: boolean; message: string }, SpwigError, number>({
    mutationFn: (id) => client.vouchers.checkEligibility(id),
  });
}

/** Calculate the discount a voucher would apply. */
export function useCalculateVoucherDiscount() {
  const client = useSpwig();
  return useMutation<{ discount_amount: string; currency: string }, SpwigError, number>({
    mutationFn: (id) => client.vouchers.calculateDiscount(id),
  });
}
