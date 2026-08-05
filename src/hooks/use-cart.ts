import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Cart, CartSummary, AddToCartInput, UpdateCartItemInput, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

interface CartContext {
  previousCart: Cart | undefined;
}

/** Fetch the current cart. */
export function useCart(options?: SpwigQueryOptions<Cart>) {
  const client = useSpwig();
  return useQuery<Cart, SpwigError>({
    queryKey: spwigKeys.cart.current,
    queryFn: () => client.cart.get(),
    staleTime: 30_000,
    ...options,
  });
}

/** Fetch a lightweight cart summary (item count, totals). */
export function useCartSummary(options?: SpwigQueryOptions<CartSummary>) {
  const client = useSpwig();
  return useQuery<CartSummary, SpwigError>({
    queryKey: spwigKeys.cart.summary,
    queryFn: () => client.cart.getSummary(),
    staleTime: 30_000,
    ...options,
  });
}

/** Add a product to the cart with optimistic updates. */
export function useAddToCart() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Cart, SpwigError, AddToCartInput, CartContext>({
    mutationFn: (data) => client.cart.add(data),
    onMutate: async (newItem) => {
      await queryClient.cancelQueries({ queryKey: spwigKeys.cart.current });
      const previousCart = queryClient.getQueryData<Cart>(spwigKeys.cart.current);

      if (previousCart) {
        const existing = previousCart.items.find(
          (i) => i.product_id === newItem.product_id && i.variant_id === (newItem.variant_id ?? null),
        );
        const optimistic: Cart = {
          ...previousCart,
          item_count: previousCart.item_count + (newItem.quantity ?? 1),
          items: existing
            ? previousCart.items.map((i) =>
                i === existing ? { ...i, quantity: i.quantity + (newItem.quantity ?? 1) } : i,
              )
            : [
                ...previousCart.items,
                {
                  id: -Date.now(),
                  product_id: newItem.product_id,
                  product_name: '',
                  product_slug: '',
                  product_image: null,
                  variant_id: newItem.variant_id ?? null,
                  variant_name: null,
                  sku: '',
                  quantity: newItem.quantity ?? 1,
                  unit_price: '0.00',
                  total_price: '0.00',
                  currency: previousCart.currency,
                  is_on_sale: false,
                  regular_total: null,
                  pricing_tier_details: null,
                  subscription_billing_display: null,
                  subscription_unit_price: null,
                },
              ],
        };
        queryClient.setQueryData(spwigKeys.cart.current, optimistic);
      }

      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(spwigKeys.cart.current, context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

/** Update a cart item quantity with optimistic updates. */
export function useUpdateCartItem() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Cart, SpwigError, { itemId: number; data: UpdateCartItemInput }, CartContext>({
    mutationFn: ({ itemId, data }) => client.cart.updateItem(itemId, data),
    onMutate: async ({ itemId, data }) => {
      await queryClient.cancelQueries({ queryKey: spwigKeys.cart.current });
      const previousCart = queryClient.getQueryData<Cart>(spwigKeys.cart.current);

      if (previousCart) {
        const optimistic: Cart = {
          ...previousCart,
          items: previousCart.items.map((i) =>
            i.id === itemId ? { ...i, quantity: data.quantity } : i,
          ),
        };
        queryClient.setQueryData(spwigKeys.cart.current, optimistic);
      }

      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(spwigKeys.cart.current, context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

/** Remove a cart item with optimistic updates. */
export function useRemoveCartItem() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Cart, SpwigError, number, CartContext>({
    mutationFn: (itemId) => client.cart.removeItem(itemId),
    onMutate: async (itemId) => {
      await queryClient.cancelQueries({ queryKey: spwigKeys.cart.current });
      const previousCart = queryClient.getQueryData<Cart>(spwigKeys.cart.current);

      if (previousCart) {
        const removed = previousCart.items.find((i) => i.id === itemId);
        const optimistic: Cart = {
          ...previousCart,
          items: previousCart.items.filter((i) => i.id !== itemId),
          item_count: previousCart.item_count - (removed?.quantity ?? 0),
        };
        queryClient.setQueryData(spwigKeys.cart.current, optimistic);
      }

      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(spwigKeys.cart.current, context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

/** Clear all items from the cart. */
export function useClearCart() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, void>({
    mutationFn: () => client.cart.clear(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

/** Apply a voucher/discount code to the cart. */
export function useApplyVoucher() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Cart, SpwigError, string>({
    mutationFn: (code) => client.cart.applyVoucher(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

/** Remove a previously applied voucher. */
export function useRemoveVoucher() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Cart, SpwigError, string>({
    mutationFn: (code) => client.cart.removeVoucher(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

/**
 * Attach a reusable PaymentToken to a subscription cart line (Spwig 1.7.1).
 *
 * Mint the token with `useBeginSubscriptionTokenSetup()` /
 * `subscriptions.beginTokenSetup()`, then bind it to each subscription line so
 * the first cycle and renewals can be charged. Requires an authenticated shopper.
 */
export function useAttachSubscriptionToken() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<
    { success: boolean; message: string },
    SpwigError,
    { itemId: number; paymentTokenId: string }
  >({
    mutationFn: ({ itemId, paymentTokenId }) =>
      client.cart.attachSubscriptionToken(itemId, paymentTokenId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
  });
}

// useApplyGiftCard / useRemoveGiftCard are gone (2.0.0): the endpoints they
// wrapped were never routed server-side and 404'd on every call. Gift cards
// are applied at CHECKOUT as payment — see useCheckoutTenders /
// useAddGiftCardTender in use-checkout.ts.

/** Fetch product recommendations for an empty cart. */
export function useEmptyCartRecommendations(options?: SpwigQueryOptions<unknown[]>) {
  const client = useSpwig();
  return useQuery<unknown[], SpwigError>({
    queryKey: [...spwigKeys.cart.all, 'empty-recommendations'],
    queryFn: () => client.cart.getEmptyRecommendations(),
    ...options,
  });
}
