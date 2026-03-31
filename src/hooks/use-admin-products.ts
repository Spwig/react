import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  ProductListResponse,
  AdminProductListParams,
  ProductCounts,
  AdminProductDetail,
  LowStockProduct,
  AdminWarehouse,
  ProductCreateInput,
  ProductUpdateInput,
  StockAdjustmentInput,
  ProductStatusUpdateInput,
  AdminProductImage,
  ProductImageReorderInput,
  AdminProductVariant,
  VariantCreateInput,
  VariantUpdateInput,
  AdminAttribute,
  AttributeCreateInput,
  AttributeAssignInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

// ---- Products CRUD ----

/** Fetch admin products with filtering and sorting. */
export function useAdminProducts(params?: AdminProductListParams, options?: SpwigQueryOptions<ProductListResponse>) {
  const client = useSpwig();
  return useQuery<ProductListResponse, SpwigError>({
    queryKey: spwigKeys.admin.products.list(params as Record<string, unknown>),
    queryFn: () => client.admin.products.products.list(params),
    ...options,
  });
}

/** Fetch product count statistics. */
export function useAdminProductCounts(options?: SpwigQueryOptions<ProductCounts>) {
  const client = useSpwig();
  return useQuery<ProductCounts, SpwigError>({
    queryKey: spwigKeys.admin.products.counts,
    queryFn: () => client.admin.products.products.getCounts(),
    ...options,
  });
}

/** Fetch a single admin product by ID. */
export function useAdminProduct(productId: number, options?: SpwigQueryOptions<AdminProductDetail>) {
  const client = useSpwig();
  return useQuery<AdminProductDetail, SpwigError>({
    queryKey: spwigKeys.admin.products.detail(productId),
    queryFn: () => client.admin.products.products.get(productId),
    enabled: productId > 0,
    ...options,
  });
}

/** Fetch a single admin product by SKU. */
export function useAdminProductBySku(sku: string, options?: SpwigQueryOptions<AdminProductDetail>) {
  const client = useSpwig();
  return useQuery<AdminProductDetail, SpwigError>({
    queryKey: spwigKeys.admin.products.bySku(sku),
    queryFn: () => client.admin.products.products.getBySku(sku),
    enabled: !!sku,
    ...options,
  });
}

/** Fetch low-stock products. */
export function useAdminLowStockProducts(options?: SpwigQueryOptions<LowStockProduct[]>) {
  const client = useSpwig();
  return useQuery<LowStockProduct[], SpwigError>({
    queryKey: spwigKeys.admin.products.lowStock,
    queryFn: () => client.admin.products.products.getLowStock(),
    ...options,
  });
}

/** Fetch warehouses. */
export function useAdminWarehouses(options?: SpwigQueryOptions<AdminWarehouse[]>) {
  const client = useSpwig();
  return useQuery<AdminWarehouse[], SpwigError>({
    queryKey: spwigKeys.admin.products.warehouses,
    queryFn: () => client.admin.products.products.getWarehouses(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Create a new product. */
export function useAdminCreateProduct(options?: SpwigMutationOptions<AdminProductDetail, ProductCreateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminProductDetail, SpwigError, ProductCreateInput>({
    mutationFn: (data) => client.admin.products.products.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

/** Update a product. */
export function useAdminUpdateProduct(
  options?: SpwigMutationOptions<AdminProductDetail, { productId: number; data: ProductUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminProductDetail, SpwigError, { productId: number; data: ProductUpdateInput }>({
    mutationFn: ({ productId, data }) => client.admin.products.products.update(productId, data),
    onSuccess: (data, { productId }) => {
      queryClient.setQueryData(spwigKeys.admin.products.detail(productId), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

/** Delete a product. */
export function useAdminDeleteProduct(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (productId) => client.admin.products.products.delete(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

/** Adjust stock quantity for a product. */
export function useAdminAdjustStock(
  options?: SpwigMutationOptions<unknown, { productId: number; data: StockAdjustmentInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<unknown, SpwigError, { productId: number; data: StockAdjustmentInput }>({
    mutationFn: ({ productId, data }) => client.admin.products.products.adjustStock(productId, data),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.inventory.all });
    },
    ...options,
  });
}

/** Update product publish status. */
export function useAdminUpdateProductStatus(
  options?: SpwigMutationOptions<unknown, { productId: number; data: ProductStatusUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<unknown, SpwigError, { productId: number; data: ProductStatusUpdateInput }>({
    mutationFn: ({ productId, data }) => client.admin.products.products.updateStatus(productId, data),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.all });
    },
    ...options,
  });
}

// ---- Product Images ----

/** Upload a product image. */
export function useAdminUploadProductImage(
  options?: SpwigMutationOptions<AdminProductImage, { productId: number; formData: FormData }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminProductImage, SpwigError, { productId: number; formData: FormData }>({
    mutationFn: ({ productId, formData }) => client.admin.products.images.upload(productId, formData),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

/** Reorder product images. */
export function useAdminReorderImages(
  options?: SpwigMutationOptions<void, { productId: number; data: ProductImageReorderInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { productId: number; data: ProductImageReorderInput }>({
    mutationFn: ({ productId, data }) => client.admin.products.images.reorder(productId, data),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

/** Delete a product image. */
export function useAdminDeleteProductImage(
  options?: SpwigMutationOptions<void, { productId: number; imageId: number }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { productId: number; imageId: number }>({
    mutationFn: ({ productId, imageId }) => client.admin.products.images.delete(productId, imageId),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

/** Set an image as the primary product image. */
export function useAdminSetPrimaryImage(
  options?: SpwigMutationOptions<void, { productId: number; imageId: number }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { productId: number; imageId: number }>({
    mutationFn: ({ productId, imageId }) => client.admin.products.images.setPrimary(productId, imageId),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

// ---- Product Variants ----

/** Fetch variants for a product. */
export function useAdminProductVariants(productId: number, options?: SpwigQueryOptions<AdminProductVariant[]>) {
  const client = useSpwig();
  return useQuery<AdminProductVariant[], SpwigError>({
    queryKey: spwigKeys.admin.products.variants(productId),
    queryFn: () => client.admin.products.variants.list(productId),
    enabled: productId > 0,
    ...options,
  });
}

/** Create a new variant. */
export function useAdminCreateVariant(
  options?: SpwigMutationOptions<AdminProductVariant, { productId: number; data: VariantCreateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminProductVariant, SpwigError, { productId: number; data: VariantCreateInput }>({
    mutationFn: ({ productId, data }) => client.admin.products.variants.create(productId, data),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.variants(productId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

/** Update a variant. */
export function useAdminUpdateVariant(
  options?: SpwigMutationOptions<AdminProductVariant, { productId: number; variantId: number; data: VariantUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminProductVariant, SpwigError, { productId: number; variantId: number; data: VariantUpdateInput }>({
    mutationFn: ({ productId, variantId, data }) => client.admin.products.variants.update(productId, variantId, data),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.variants(productId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

/** Delete a variant. */
export function useAdminDeleteVariant(
  options?: SpwigMutationOptions<void, { productId: number; variantId: number }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { productId: number; variantId: number }>({
    mutationFn: ({ productId, variantId }) => client.admin.products.variants.delete(productId, variantId),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.variants(productId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}

// ---- Product Attributes ----

/** Fetch available attributes. */
export function useAdminAttributes(options?: SpwigQueryOptions<AdminAttribute[]>) {
  const client = useSpwig();
  return useQuery<AdminAttribute[], SpwigError>({
    queryKey: spwigKeys.admin.products.attributes,
    queryFn: () => client.admin.products.attributes.list(),
    ...options,
  });
}

/** Create a new attribute. */
export function useAdminCreateAttribute(options?: SpwigMutationOptions<AdminAttribute, AttributeCreateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminAttribute, SpwigError, AttributeCreateInput>({
    mutationFn: (data) => client.admin.products.attributes.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.attributes });
    },
    ...options,
  });
}

/** Assign attributes to a product. */
export function useAdminAssignAttributes(
  options?: SpwigMutationOptions<void, { productId: number; data: AttributeAssignInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { productId: number; data: AttributeAssignInput }>({
    mutationFn: ({ productId, data }) => client.admin.products.attributes.assign(productId, data),
    onSuccess: (_, { productId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.products.detail(productId) });
    },
    ...options,
  });
}
