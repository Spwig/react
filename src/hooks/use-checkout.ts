import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CheckoutSession,
  Address,
  ShippingMethod,
  PaymentProvider,
  CompletedOrder,
  ValidationResult,
  ContactInput,
  ContactResult,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the current checkout session. */
export function useCheckoutSession(options?: SpwigQueryOptions<CheckoutSession>) {
  const client = useSpwig();
  return useQuery<CheckoutSession, SpwigError>({
    queryKey: spwigKeys.checkout.session,
    queryFn: () => client.checkout.getSession(),
    staleTime: 0,
    ...options,
  });
}

/**
 * Persist the customer's contact details, optionally creating and signing in
 * an account when a `password` is supplied. Required before `complete()` for
 * digital-only and booking-only carts, which skip the shipping step where an
 * email would otherwise be captured.
 */
export function useSetContact(options?: SpwigMutationOptions<ContactResult, ContactInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<ContactResult, SpwigError, ContactInput>({
    mutationFn: (contact) => client.checkout.setContact(contact),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.session });
    },
    ...options,
  });
}

/** Set the shipping address for checkout. */
export function useSetShippingAddress(options?: SpwigMutationOptions<CheckoutSession, Address>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutSession, SpwigError, Address>({
    mutationFn: (address) => client.checkout.setShippingAddress(address),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.session });
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.shippingMethods });
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.paymentProviders });
    },
    ...options,
  });
}

/** Set the billing address for checkout. */
export function useSetBillingAddress(options?: SpwigMutationOptions<CheckoutSession, Address>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutSession, SpwigError, Address>({
    mutationFn: (address) => client.checkout.setBillingAddress(address),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.session });
    },
    ...options,
  });
}

/** Fetch available shipping methods. */
export function useShippingMethods(options?: SpwigQueryOptions<ShippingMethod[]>) {
  const client = useSpwig();
  return useQuery<ShippingMethod[], SpwigError>({
    queryKey: spwigKeys.checkout.shippingMethods,
    queryFn: () => client.checkout.getShippingMethods(),
    staleTime: 0,
    ...options,
  });
}

/** Select a shipping method. */
export function useSelectShippingMethod(options?: SpwigMutationOptions<CheckoutSession, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutSession, SpwigError, number>({
    mutationFn: (methodId) => client.checkout.selectShippingMethod(methodId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.session });
    },
    ...options,
  });
}

/** Fetch available payment providers. */
export function usePaymentProviders(options?: SpwigQueryOptions<PaymentProvider[]>) {
  const client = useSpwig();
  return useQuery<PaymentProvider[], SpwigError>({
    queryKey: spwigKeys.checkout.paymentProviders,
    queryFn: () => client.checkout.getPaymentProviders(),
    staleTime: 0,
    ...options,
  });
}

/** Select a payment method/provider. */
export function useSelectPaymentMethod(options?: SpwigMutationOptions<CheckoutSession, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutSession, SpwigError, string>({
    mutationFn: (providerSlug) => client.checkout.selectPaymentMethod(providerSlug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.session });
    },
    ...options,
  });
}

/** Validate the checkout before completing. */
export function useValidateCheckout(options?: SpwigMutationOptions<ValidationResult, void>) {
  const client = useSpwig();
  return useMutation<ValidationResult, SpwigError, void>({
    mutationFn: () => client.checkout.validate(),
    ...options,
  });
}

/** Complete the checkout and create the order. */
export function useCompleteCheckout(options?: SpwigMutationOptions<CompletedOrder, Record<string, unknown> | undefined>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CompletedOrder, SpwigError, Record<string, unknown> | undefined>({
    mutationFn: (paymentData) => client.checkout.complete(paymentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.orders.all });
    },
    ...options,
  });
}

// === Tenders (gift card / store credit) — 2.0.0 ===
//
// A tender is money the customer already holds, applied against the post-tax
// total. amount_due — not total_amount — is what a payment provider should be
// asked for; when it reaches "0.00", complete the checkout WITHOUT creating a
// payment intent. Any intent created before a tender change is stale.

import type { CheckoutTenders } from '@spwig/sdk';

/** Tenders held against the current checkout, and what is still due. */
export function useCheckoutTenders(options?: SpwigQueryOptions<CheckoutTenders>) {
  const client = useSpwig();
  return useQuery<CheckoutTenders, SpwigError>({
    queryKey: spwigKeys.checkout.tenders,
    queryFn: () => client.checkout.listTenders(),
    ...options,
  });
}

/** Apply a gift card as payment. Holds only; nothing is debited until payment confirms. */
export function useAddGiftCardTender() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutTenders, SpwigError, string>({
    mutationFn: (code) => client.checkout.addGiftCardTender(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.all });
    },
  });
}

/** Apply the signed-in customer's wallet balance as payment. Guests receive 403. */
export function useAddWalletTender() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutTenders, SpwigError, void>({
    mutationFn: () => client.checkout.addWalletTender(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.all });
    },
  });
}

/** Release a tender hold. amount_due rises accordingly. */
export function useRemoveTender() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CheckoutTenders, SpwigError, string>({
    mutationFn: (tenderId) => client.checkout.removeTender(tenderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.checkout.all });
    },
  });
}
