import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  InventoryDashboard,
  LowStockListResponse,
  LowStockListParams,
  VelocityResponse,
  VelocityParams,
  MovementListResponse,
  MovementListParams,
  ReorderSuggestionListResponse,
  ReorderSuggestionParams,
  InventorySettings,
  InventorySettingsUpdateInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch inventory dashboard overview. */
export function useAdminInventoryDashboard(options?: SpwigQueryOptions<InventoryDashboard>) {
  const client = useSpwig();
  return useQuery<InventoryDashboard, SpwigError>({
    queryKey: spwigKeys.admin.inventory.dashboard,
    queryFn: () => client.admin.inventory.getDashboard(),
    ...options,
  });
}

/** Fetch low stock products with velocity data and severity levels. */
export function useAdminLowStock(params?: LowStockListParams, options?: SpwigQueryOptions<LowStockListResponse>) {
  const client = useSpwig();
  return useQuery<LowStockListResponse, SpwigError>({
    queryKey: spwigKeys.admin.inventory.lowStock(params as Record<string, unknown>),
    queryFn: () => client.admin.inventory.getLowStock(params),
    ...options,
  });
}

/** Fetch stock velocity for a specific product. */
export function useAdminStockVelocity(params: VelocityParams, options?: SpwigQueryOptions<VelocityResponse>) {
  const client = useSpwig();
  return useQuery<VelocityResponse, SpwigError>({
    queryKey: spwigKeys.admin.inventory.velocity(params as Record<string, unknown>),
    queryFn: () => client.admin.inventory.getVelocity(params),
    enabled: params.product_id > 0,
    ...options,
  });
}

/** Fetch stock movement history for a product. */
export function useAdminStockMovements(params: MovementListParams, options?: SpwigQueryOptions<MovementListResponse>) {
  const client = useSpwig();
  return useQuery<MovementListResponse, SpwigError>({
    queryKey: spwigKeys.admin.inventory.movements(params as Record<string, unknown>),
    queryFn: () => client.admin.inventory.getMovements(params),
    enabled: params.product_id > 0,
    ...options,
  });
}

/** Fetch reorder suggestions based on velocity analysis. */
export function useAdminReorderSuggestions(
  params?: ReorderSuggestionParams,
  options?: SpwigQueryOptions<ReorderSuggestionListResponse>,
) {
  const client = useSpwig();
  return useQuery<ReorderSuggestionListResponse, SpwigError>({
    queryKey: spwigKeys.admin.inventory.reorder(params as Record<string, unknown>),
    queryFn: () => client.admin.inventory.getReorderSuggestions(params),
    ...options,
  });
}

/** Fetch inventory settings. */
export function useAdminInventorySettings(options?: SpwigQueryOptions<InventorySettings>) {
  const client = useSpwig();
  return useQuery<InventorySettings, SpwigError>({
    queryKey: spwigKeys.admin.inventory.settings,
    queryFn: () => client.admin.inventory.getSettings(),
    ...options,
  });
}

/** Update inventory settings. */
export function useAdminUpdateInventorySettings(
  options?: SpwigMutationOptions<InventorySettings, InventorySettingsUpdateInput>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<InventorySettings, SpwigError, InventorySettingsUpdateInput>({
    mutationFn: (data) => client.admin.inventory.updateSettings(data),
    onSuccess: (data) => {
      queryClient.setQueryData(spwigKeys.admin.inventory.settings, data);
    },
    ...options,
  });
}
