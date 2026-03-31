import { useQuery, useMutation } from '@tanstack/react-query';
import type {
  TaxRate,
  TaxPresetGroup,
  TaxCalculationResult,
  TaxCalculationItem,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** List tax rates with optional filtering. */
export function useTaxRates(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<TaxRate>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<TaxRate>, SpwigError>({
    queryKey: spwigKeys.tax.list(params),
    queryFn: () => client.tax.list(params),
    staleTime: 300_000,
    ...options,
  });
}

/** Get a specific tax rate by ID. */
export function useTaxRate(id: number, options?: SpwigQueryOptions<TaxRate>) {
  const client = useSpwig();
  return useQuery<TaxRate, SpwigError>({
    queryKey: spwigKeys.tax.detail(id),
    queryFn: () => client.tax.get(id),
    staleTime: 300_000,
    ...options,
  });
}

/** Calculate tax for items and a shipping address. */
export function useCalculateTax() {
  const client = useSpwig();
  return useMutation<
    TaxCalculationResult,
    SpwigError,
    {
      country: string;
      state?: string;
      city?: string;
      postal_code?: string;
      items: TaxCalculationItem[];
      shipping_cost?: string;
    }
  >({
    mutationFn: (data) => client.tax.calculate(data),
  });
}

/** Get tax rates grouped by country. */
export function useTaxRatesByCountry(options?: SpwigQueryOptions<Record<string, TaxRate[]>>) {
  const client = useSpwig();
  return useQuery<Record<string, TaxRate[]>, SpwigError>({
    queryKey: spwigKeys.tax.byCountry,
    queryFn: () => client.tax.getByCountry(),
    staleTime: 300_000,
    ...options,
  });
}

/** List available tax presets (e.g. EU VAT, US Sales Tax). */
export function useTaxPresets(options?: SpwigQueryOptions<TaxPresetGroup[]>) {
  const client = useSpwig();
  return useQuery<TaxPresetGroup[], SpwigError>({
    queryKey: spwigKeys.tax.presets,
    queryFn: () => client.tax.getPresets(),
    staleTime: 300_000,
    ...options,
  });
}
