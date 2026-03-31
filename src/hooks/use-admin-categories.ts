import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CategoryListResponse,
  AdminCategoryListParams,
  AdminCategory,
  CategoryCreateInput,
  CategoryUpdateInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch admin categories with filtering and pagination. */
export function useAdminCategories(params?: AdminCategoryListParams, options?: SpwigQueryOptions<CategoryListResponse>) {
  const client = useSpwig();
  return useQuery<CategoryListResponse, SpwigError>({
    queryKey: spwigKeys.admin.categories.list(params as Record<string, unknown>),
    queryFn: () => client.admin.categories.list(params),
    ...options,
  });
}

/** Fetch a single admin category by ID. */
export function useAdminCategory(categoryId: number, options?: SpwigQueryOptions<AdminCategory>) {
  const client = useSpwig();
  return useQuery<AdminCategory, SpwigError>({
    queryKey: spwigKeys.admin.categories.detail(categoryId),
    queryFn: () => client.admin.categories.get(categoryId),
    enabled: categoryId > 0,
    ...options,
  });
}

/** Create a new category. */
export function useAdminCreateCategory(options?: SpwigMutationOptions<AdminCategory, CategoryCreateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminCategory, SpwigError, CategoryCreateInput>({
    mutationFn: (data) => client.admin.categories.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.all });
    },
    ...options,
  });
}

/** Update a category. */
export function useAdminUpdateCategory(
  options?: SpwigMutationOptions<AdminCategory, { categoryId: number; data: CategoryUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminCategory, SpwigError, { categoryId: number; data: CategoryUpdateInput }>({
    mutationFn: ({ categoryId, data }) => client.admin.categories.update(categoryId, data),
    onSuccess: (data, { categoryId }) => {
      queryClient.setQueryData(spwigKeys.admin.categories.detail(categoryId), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.all });
    },
    ...options,
  });
}

/** Delete a category. */
export function useAdminDeleteCategory(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (categoryId) => client.admin.categories.delete(categoryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.all });
    },
    ...options,
  });
}

/** Upload a category image. */
export function useAdminUploadCategoryImage(
  options?: SpwigMutationOptions<unknown, { categoryId: number; formData: FormData }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<unknown, SpwigError, { categoryId: number; formData: FormData }>({
    mutationFn: ({ categoryId, formData }) => client.admin.categories.uploadImage(categoryId, formData),
    onSuccess: (_, { categoryId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.detail(categoryId) });
    },
    ...options,
  });
}

/** Delete a category image. */
export function useAdminDeleteCategoryImage(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (categoryId) => client.admin.categories.deleteImage(categoryId),
    onSuccess: (_, categoryId) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.detail(categoryId) });
    },
    ...options,
  });
}

/** Upload a category banner. */
export function useAdminUploadCategoryBanner(
  options?: SpwigMutationOptions<unknown, { categoryId: number; formData: FormData }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<unknown, SpwigError, { categoryId: number; formData: FormData }>({
    mutationFn: ({ categoryId, formData }) => client.admin.categories.uploadBanner(categoryId, formData),
    onSuccess: (_, { categoryId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.detail(categoryId) });
    },
    ...options,
  });
}

/** Delete a category banner. */
export function useAdminDeleteCategoryBanner(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (categoryId) => client.admin.categories.deleteBanner(categoryId),
    onSuccess: (_, categoryId) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.categories.detail(categoryId) });
    },
    ...options,
  });
}
