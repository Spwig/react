import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CustomizerConfig,
  ClipartItem,
  FontInfo,
  DesignTemplate,
  SavedDesign,
  SaveDesignInput,
  PriceCalculation,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch customization configuration for a product. */
export function useCustomizerConfig(productId: number, options?: SpwigQueryOptions<CustomizerConfig>) {
  const client = useSpwig();
  return useQuery<CustomizerConfig, SpwigError>({
    queryKey: spwigKeys.customizer.config(productId),
    queryFn: () => client.customizer.getConfig(productId),
    enabled: productId > 0,
    ...options,
  });
}

/** Fetch available clipart items. */
export function useClipart(options?: SpwigQueryOptions<{ assets: ClipartItem[] }>) {
  const client = useSpwig();
  return useQuery<{ assets: ClipartItem[] }, SpwigError>({
    queryKey: spwigKeys.customizer.clipart,
    queryFn: () => client.customizer.getClipart(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch available fonts for the customizer. */
export function useCustomizerFonts(options?: SpwigQueryOptions<FontInfo[]>) {
  const client = useSpwig();
  return useQuery<FontInfo[], SpwigError>({
    queryKey: spwigKeys.customizer.fonts,
    queryFn: () => client.customizer.getFonts(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch design templates for a product. */
export function useCustomizerTemplates(productId: number, options?: SpwigQueryOptions<DesignTemplate[]>) {
  const client = useSpwig();
  return useQuery<DesignTemplate[], SpwigError>({
    queryKey: spwigKeys.customizer.templates(productId),
    queryFn: () => client.customizer.getTemplates(productId),
    enabled: productId > 0,
    ...options,
  });
}

/** Fetch the customer's saved designs. */
export function useSavedDesigns(options?: SpwigQueryOptions<{ designs: SavedDesign[] }>) {
  const client = useSpwig();
  return useQuery<{ designs: SavedDesign[] }, SpwigError>({
    queryKey: spwigKeys.customizer.designs.list,
    queryFn: () => client.customizer.listDesigns(),
    ...options,
  });
}

/** Fetch a single saved design by ID. */
export function useSavedDesign(id: number, options?: SpwigQueryOptions<SavedDesign>) {
  const client = useSpwig();
  return useQuery<SavedDesign, SpwigError>({
    queryKey: spwigKeys.customizer.designs.detail(id),
    queryFn: () => client.customizer.getDesign(id),
    enabled: id > 0,
    ...options,
  });
}

/** Save a design. */
export function useSaveDesign(options?: SpwigMutationOptions<SavedDesign, SaveDesignInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<SavedDesign, SpwigError, SaveDesignInput>({
    mutationFn: (data) => client.customizer.saveDesign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.customizer.designs.all });
    },
    ...options,
  });
}

/** Delete a saved design. */
export function useDeleteDesign(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.customizer.deleteDesign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.customizer.designs.all });
    },
    ...options,
  });
}

/** Calculate the price for a customized product. */
export function useCalculateCustomizerPrice(options?: SpwigMutationOptions<PriceCalculation, Record<string, unknown>>) {
  const client = useSpwig();
  return useMutation<PriceCalculation, SpwigError, Record<string, unknown>>({
    mutationFn: (data) => client.customizer.calculatePrice(data),
    ...options,
  });
}

/** Prepare a customized product for adding to cart. */
export function usePrepareForCart(
  options?: SpwigMutationOptions<
    { success: boolean; design_token: string; pricing: Record<string, unknown> },
    Record<string, unknown>
  >,
) {
  const client = useSpwig();
  return useMutation<
    { success: boolean; design_token: string; pricing: Record<string, unknown> },
    SpwigError,
    Record<string, unknown>
  >({
    mutationFn: (data) => client.customizer.prepareForCart(data),
    ...options,
  });
}
