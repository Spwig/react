import { useQuery, useMutation } from '@tanstack/react-query';
import type {
  GeoLocation,
  GeoPreference,
  Country,
  CurrencySuggestion,
  LanguageSuggestion,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Resolve the current visitor's geographic location. */
export function useGeoLocation(options?: SpwigQueryOptions<GeoLocation>) {
  const client = useSpwig();
  return useQuery<GeoLocation, SpwigError>({
    queryKey: spwigKeys.geoip.location,
    queryFn: () => client.geoip.resolve(),
    staleTime: 30 * 60_000,
    ...options,
  });
}

/** Get a currency suggestion based on the visitor's location. */
export function useCurrencySuggestion(options?: SpwigQueryOptions<CurrencySuggestion>) {
  const client = useSpwig();
  return useQuery<CurrencySuggestion, SpwigError>({
    queryKey: spwigKeys.geoip.currencySuggestion,
    queryFn: () => client.geoip.suggestCurrency(),
    staleTime: 30 * 60_000,
    ...options,
  });
}

/** Get a language suggestion based on the visitor's location. */
export function useLanguageSuggestion(options?: SpwigQueryOptions<LanguageSuggestion>) {
  const client = useSpwig();
  return useQuery<LanguageSuggestion, SpwigError>({
    queryKey: spwigKeys.geoip.languageSuggestion,
    queryFn: () => client.geoip.suggestLanguage(),
    staleTime: 30 * 60_000,
    ...options,
  });
}

/** List all available countries. */
export function useCountries(options?: SpwigQueryOptions<Country[]>) {
  const client = useSpwig();
  return useQuery<Country[], SpwigError>({
    queryKey: spwigKeys.geoip.countries,
    queryFn: () => client.geoip.listCountries(),
    staleTime: Infinity,
    ...options,
  });
}

/** Set geographic preference for the session. */
export function useSetGeoPreference(options?: SpwigMutationOptions<void, GeoPreference>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, GeoPreference>({
    mutationFn: (data) => client.geoip.setPreference(data),
    ...options,
  });
}

/** Report a location correction. */
export function useReportGeoCorrection(
  options?: SpwigMutationOptions<void, { actual_country?: string; actual_city?: string; actual_region?: string; feedback?: string }>,
) {
  const client = useSpwig();
  return useMutation<
    void,
    SpwigError,
    { actual_country?: string; actual_city?: string; actual_region?: string; feedback?: string }
  >({
    mutationFn: (data) => client.geoip.reportCorrection(data),
    ...options,
  });
}
