import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { StoreInfo, StoreContact, StoreSocial, StoreCurrency, Currency, SetRegionResult, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch complete store information. */
export function useStoreInfo(options?: SpwigQueryOptions<StoreInfo>) {
  const client = useSpwig();
  return useQuery<StoreInfo, SpwigError>({
    queryKey: spwigKeys.store.info,
    queryFn: () => client.store.getInfo(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch store contact details. */
export function useStoreContact(options?: SpwigQueryOptions<StoreContact>) {
  const client = useSpwig();
  return useQuery<StoreContact, SpwigError>({
    queryKey: spwigKeys.store.contact,
    queryFn: () => client.store.getContact(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch store social media links. */
export function useStoreSocial(options?: SpwigQueryOptions<StoreSocial>) {
  const client = useSpwig();
  return useQuery<StoreSocial, SpwigError>({
    queryKey: spwigKeys.store.social,
    queryFn: () => client.store.getSocial(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch all active currencies in the store. */
export function useStoreCurrencies(options?: SpwigQueryOptions<Currency[]>) {
  const client = useSpwig();
  return useQuery<Currency[], SpwigError>({
    queryKey: spwigKeys.store.currencies,
    queryFn: () => client.store.listCurrencies(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch the current active currency settings. */
export function useStoreCurrency(options?: SpwigQueryOptions<StoreCurrency>) {
  const client = useSpwig();
  return useQuery<StoreCurrency, SpwigError>({
    queryKey: spwigKeys.store.currency,
    queryFn: () => client.store.getCurrency(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch basic store name and description. */
export function useStoreBasicInfo(options?: SpwigQueryOptions<{ name: string; description: string }>) {
  const client = useSpwig();
  return useQuery<{ name: string; description: string }, SpwigError>({
    queryKey: spwigKeys.store.basicInfo,
    queryFn: () => client.store.getBasicInfo(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch accepted payment method names. */
export function useStorePaymentMethods(options?: SpwigQueryOptions<string[]>) {
  const client = useSpwig();
  return useQuery<string[], SpwigError>({
    queryKey: spwigKeys.store.paymentMethods,
    queryFn: () => client.store.getPaymentMethods(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch store shipping information. */
export function useStoreShippingInfo(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.store.shippingInfo,
    queryFn: () => client.store.getShippingInfo(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Switch the active currency for the session. */
export function useSetCurrency(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string>({
    mutationFn: (code) => client.store.setCurrency(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.store.currency });
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
    ...options,
  });
}

/**
 * Set the shopper's ship-to region from a destination country (Spwig 1.7.1).
 *
 * `country` is an ISO-3166 alpha-2 code the store ships to. Invalidates the
 * catalog (product `ships_to_region` / regional stock), cart (regional pricing),
 * and currency (the region may switch the active currency).
 */
export function useSetRegion(options?: SpwigMutationOptions<SetRegionResult, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<SetRegionResult, SpwigError, string>({
    mutationFn: (country) => client.store.setRegion(country),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.catalog.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.store.currency });
    },
    ...options,
  });
}
