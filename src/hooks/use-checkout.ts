import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CheckoutSession,
  Address,
  ShippingMethod,
  PaymentProvider,
  CompletedOrder,
  ValidationResult,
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
