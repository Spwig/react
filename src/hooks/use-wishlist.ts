import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { WishlistItem, PaginatedResponse, PaginationParams, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the customer's wishlist. */
export function useWishlist(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<WishlistItem>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<WishlistItem>, SpwigError>({
    queryKey: spwigKeys.wishlist.list(params as Record<string, unknown>),
    queryFn: () => client.wishlist.list(params),
    ...options,
  });
}

/** Add a product to the wishlist. */
export function useAddToWishlist(options?: SpwigMutationOptions<WishlistItem, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<WishlistItem, SpwigError, number>({
    mutationFn: (productId) => client.wishlist.add(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.wishlist.all });
    },
    ...options,
  });
}

interface WishlistContext {
  queries: [readonly unknown[], PaginatedResponse<WishlistItem> | undefined][];
}

/** Remove an item from the wishlist with optimistic updates. */
export function useRemoveFromWishlist() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number, WishlistContext>({
    mutationFn: (itemId) => client.wishlist.remove(itemId),
    onMutate: async (itemId) => {
      await queryClient.cancelQueries({ queryKey: spwigKeys.wishlist.all });
      const queries = queryClient.getQueriesData<PaginatedResponse<WishlistItem>>({
        queryKey: spwigKeys.wishlist.all,
      });

      queries.forEach(([key, data]) => {
        if (data) {
          queryClient.setQueryData(key, {
            ...data,
            count: data.count - 1,
            results: data.results.filter((item) => item.id !== itemId),
          });
        }
      });

      return { queries };
    },
    onError: (_err, _vars, context) => {
      context?.queries.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.wishlist.all });
    },
  });
}
