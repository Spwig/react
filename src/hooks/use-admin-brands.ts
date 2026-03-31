import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  BrandListResponse,
  AdminBrandListParams,
  AdminBrand,
  BrandCreateInput,
  BrandUpdateInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch admin brands with filtering and pagination. */
export function useAdminBrands(params?: AdminBrandListParams, options?: SpwigQueryOptions<BrandListResponse>) {
  const client = useSpwig();
  return useQuery<BrandListResponse, SpwigError>({
    queryKey: spwigKeys.admin.brands.list(params as Record<string, unknown>),
    queryFn: () => client.admin.brands.list(params),
    ...options,
  });
}

/** Fetch a single admin brand by ID. */
export function useAdminBrand(brandId: number, options?: SpwigQueryOptions<AdminBrand>) {
  const client = useSpwig();
  return useQuery<AdminBrand, SpwigError>({
    queryKey: spwigKeys.admin.brands.detail(brandId),
    queryFn: () => client.admin.brands.get(brandId),
    enabled: brandId > 0,
    ...options,
  });
}

/** Create a new brand. */
export function useAdminCreateBrand(options?: SpwigMutationOptions<AdminBrand, BrandCreateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminBrand, SpwigError, BrandCreateInput>({
    mutationFn: (data) => client.admin.brands.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.brands.all });
    },
    ...options,
  });
}

/** Update a brand. */
export function useAdminUpdateBrand(
  options?: SpwigMutationOptions<AdminBrand, { brandId: number; data: BrandUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminBrand, SpwigError, { brandId: number; data: BrandUpdateInput }>({
    mutationFn: ({ brandId, data }) => client.admin.brands.update(brandId, data),
    onSuccess: (data, { brandId }) => {
      queryClient.setQueryData(spwigKeys.admin.brands.detail(brandId), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.brands.all });
    },
    ...options,
  });
}

/** Delete a brand. */
export function useAdminDeleteBrand(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (brandId) => client.admin.brands.delete(brandId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.brands.all });
    },
    ...options,
  });
}
