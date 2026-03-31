import { useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  BulkOperationResult,
  BulkStockAdjustInput,
  BulkPriceUpdateInput,
  BulkAssignCategoryInput,
  BulkAssignTagsInput,
  BulkSaleUpdateInput,
  BulkOrderStatusInput,
  BulkOrderFulfillInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigMutationOptions } from '../types.js';

/** Bulk adjust stock quantities across products/variants/warehouses. */
export function useAdminBulkStockAdjust(options?: SpwigMutationOptions<BulkOperationResult, BulkStockAdjustInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkStockAdjustInput>({
    mutationFn: (data) => client.admin.bulk.stock.adjust(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.inventory.all });
    },
    ...options,
  });
}

/** Bulk update product prices. */
export function useAdminBulkPriceUpdate(options?: SpwigMutationOptions<BulkOperationResult, BulkPriceUpdateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkPriceUpdateInput>({
    mutationFn: (data) => client.admin.bulk.products.updatePrices(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

/** Bulk assign products to a category. */
export function useAdminBulkAssignCategory(
  options?: SpwigMutationOptions<BulkOperationResult, BulkAssignCategoryInput>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkAssignCategoryInput>({
    mutationFn: (data) => client.admin.bulk.products.assignCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.all });
    },
    ...options,
  });
}

/** Bulk assign/replace/remove tags on products. */
export function useAdminBulkAssignTags(options?: SpwigMutationOptions<BulkOperationResult, BulkAssignTagsInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkAssignTagsInput>({
    mutationFn: (data) => client.admin.bulk.products.assignTags(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

/** Bulk update sale settings on products. */
export function useAdminBulkUpdateSale(options?: SpwigMutationOptions<BulkOperationResult, BulkSaleUpdateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkSaleUpdateInput>({
    mutationFn: (data) => client.admin.bulk.products.updateSale(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

/** Bulk update order statuses. */
export function useAdminBulkOrderStatus(options?: SpwigMutationOptions<BulkOperationResult, BulkOrderStatusInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkOrderStatusInput>({
    mutationFn: (data) => client.admin.bulk.orders.updateStatus(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.all });
    },
    ...options,
  });
}

/** Bulk fulfill orders with optional tracking info. */
export function useAdminBulkFulfill(options?: SpwigMutationOptions<BulkOperationResult, BulkOrderFulfillInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BulkOperationResult, SpwigError, BulkOrderFulfillInput>({
    mutationFn: (data) => client.admin.bulk.orders.fulfill(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.all });
    },
    ...options,
  });
}
