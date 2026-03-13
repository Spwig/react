import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  PaymentIntent,
  SavedPaymentMethod,
  CreatePaymentIntentInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Create a new payment intent. */
export function useCreatePaymentIntent(options?: SpwigMutationOptions<PaymentIntent, CreatePaymentIntentInput>) {
  const client = useSpwig();
  return useMutation<PaymentIntent, SpwigError, CreatePaymentIntentInput>({
    mutationFn: (data) => client.payments.createIntent(data),
    ...options,
  });
}

/** Fetch a payment intent by ID. */
export function usePaymentIntent(id: string, options?: SpwigQueryOptions<PaymentIntent>) {
  const client = useSpwig();
  return useQuery<PaymentIntent, SpwigError>({
    queryKey: spwigKeys.payments.intent(id),
    queryFn: () => client.payments.getIntent(id),
    enabled: !!id,
    ...options,
  });
}

/** Confirm a payment intent. */
export function useConfirmPaymentIntent(
  options?: SpwigMutationOptions<PaymentIntent, { id: string; data?: Record<string, unknown> }>,
) {
  const client = useSpwig();
  return useMutation<PaymentIntent, SpwigError, { id: string; data?: Record<string, unknown> }>({
    mutationFn: ({ id, data }) => client.payments.confirmIntent(id, data),
    ...options,
  });
}

/** Cancel a payment intent. */
export function useCancelPaymentIntent(options?: SpwigMutationOptions<PaymentIntent, string>) {
  const client = useSpwig();
  return useMutation<PaymentIntent, SpwigError, string>({
    mutationFn: (id) => client.payments.cancelIntent(id),
    ...options,
  });
}

/** Fetch saved payment methods. */
export function useSavedPaymentMethods(options?: SpwigQueryOptions<SavedPaymentMethod[]>) {
  const client = useSpwig();
  return useQuery<SavedPaymentMethod[], SpwigError>({
    queryKey: spwigKeys.payments.methods,
    queryFn: () => client.payments.listMethods(),
    ...options,
  });
}

/** Delete a saved payment method. */
export function useDeletePaymentMethod(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string>({
    mutationFn: (id) => client.payments.deleteMethod(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.payments.methods });
    },
    ...options,
  });
}

/** Set a payment method as the default. */
export function useSetDefaultPaymentMethod(options?: SpwigMutationOptions<SavedPaymentMethod, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<SavedPaymentMethod, SpwigError, string>({
    mutationFn: (id) => client.payments.setDefaultMethod(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.payments.methods });
    },
    ...options,
  });
}

/** Save a new payment method. */
export function useCreatePaymentMethod(options?: SpwigMutationOptions<SavedPaymentMethod, Record<string, unknown>>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<SavedPaymentMethod, SpwigError, Record<string, unknown>>({
    mutationFn: (data) => client.payments.createMethod(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.payments.methods });
    },
    ...options,
  });
}
