import { useQuery, useMutation } from '@tanstack/react-query';
import type { AddressSuggestion, AddressValidation, AddressInput, NormalizedAddress, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Get address autocomplete suggestions. Only runs when query has 3+ characters. */
export function useAddressAutocomplete(
  query: string,
  params?: { country?: string; lat?: number; lon?: number; limit?: number },
  options?: SpwigQueryOptions<{ suggestions: AddressSuggestion[] }>,
) {
  const client = useSpwig();
  return useQuery<{ suggestions: AddressSuggestion[] }, SpwigError>({
    queryKey: spwigKeys.addressService.autocomplete(query, params as Record<string, unknown>),
    queryFn: () => client.addressService.autocomplete(query, params),
    enabled: query.length >= 3,
    staleTime: 10_000,
    ...options,
  });
}

/** Validate an address. */
export function useValidateAddress(options?: SpwigMutationOptions<AddressValidation, AddressInput>) {
  const client = useSpwig();
  return useMutation<AddressValidation, SpwigError, AddressInput>({
    mutationFn: (data) => client.addressService.validate(data),
    ...options,
  });
}

/** Normalize an address to a standard format. */
export function useNormalizeAddress(options?: SpwigMutationOptions<NormalizedAddress, string>) {
  const client = useSpwig();
  return useMutation<NormalizedAddress, SpwigError, string>({
    mutationFn: (address) => client.addressService.normalize(address),
    ...options,
  });
}

/** Enhance an address with additional data. */
export function useEnhanceAddress(options?: SpwigMutationOptions<{ enhanced: NormalizedAddress }, { address: AddressInput }>) {
  const client = useSpwig();
  return useMutation<{ enhanced: NormalizedAddress }, SpwigError, { address: AddressInput }>({
    mutationFn: (data) => client.addressService.enhance(data),
    ...options,
  });
}

/** Reverse geocode coordinates to an address. */
export function useReverseGeocode(lat: number, lon: number, options?: SpwigQueryOptions<NormalizedAddress>) {
  const client = useSpwig();
  return useQuery<NormalizedAddress, SpwigError>({
    queryKey: ['address-service', 'reverse', lat, lon],
    queryFn: () => client.addressService.reverseGeocode(lat, lon),
    enabled: lat !== 0 || lon !== 0,
    staleTime: 30 * 60_000,
    ...options,
  });
}
