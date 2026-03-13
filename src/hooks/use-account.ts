import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  CustomerProfile,
  UpdateProfileInput,
  CustomerAddress,
  CreateAddressInput,
  CommunicationPreference,
  CommunicationPreferenceUpdate,
  DashboardPreferences,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the current customer's profile. */
export function useProfile(options?: SpwigQueryOptions<CustomerProfile>) {
  const client = useSpwig();
  return useQuery<CustomerProfile, SpwigError>({
    queryKey: spwigKeys.account.profile,
    queryFn: () => client.account.getProfile(),
    ...options,
  });
}

/** Update the current customer's profile. */
export function useUpdateProfile(options?: SpwigMutationOptions<CustomerProfile, UpdateProfileInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CustomerProfile, SpwigError, UpdateProfileInput>({
    mutationFn: (data) => client.account.updateProfile(data),
    onSuccess: (data) => {
      queryClient.setQueryData(spwigKeys.account.profile, data);
    },
    ...options,
  });
}

/** Fetch all saved addresses. */
export function useAddresses(options?: SpwigQueryOptions<CustomerAddress[]>) {
  const client = useSpwig();
  return useQuery<CustomerAddress[], SpwigError>({
    queryKey: spwigKeys.account.addresses.list,
    queryFn: () => client.account.listAddresses(),
    ...options,
  });
}

/** Fetch a single address by ID. */
export function useAddress(id: number, options?: SpwigQueryOptions<CustomerAddress>) {
  const client = useSpwig();
  return useQuery<CustomerAddress, SpwigError>({
    queryKey: spwigKeys.account.addresses.detail(id),
    queryFn: () => client.account.getAddress(id),
    enabled: id > 0,
    ...options,
  });
}

/** Create a new address. */
export function useCreateAddress(options?: SpwigMutationOptions<CustomerAddress, CreateAddressInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CustomerAddress, SpwigError, CreateAddressInput>({
    mutationFn: (data) => client.account.createAddress(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.addresses.all });
    },
    ...options,
  });
}

/** Update an existing address. */
export function useUpdateAddress(
  options?: SpwigMutationOptions<CustomerAddress, { id: number; data: Partial<CreateAddressInput> }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CustomerAddress, SpwigError, { id: number; data: Partial<CreateAddressInput> }>({
    mutationFn: ({ id, data }) => client.account.updateAddress(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.addresses.all });
    },
    ...options,
  });
}

/** Delete an address. */
export function useDeleteAddress(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.account.deleteAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.addresses.all });
    },
    ...options,
  });
}

/** Fetch communication preferences. */
export function useCommunicationPreferences(options?: SpwigQueryOptions<CommunicationPreference>) {
  const client = useSpwig();
  return useQuery<CommunicationPreference, SpwigError>({
    queryKey: spwigKeys.account.communicationPreferences,
    queryFn: () => client.account.getCommunicationPreferences(),
    ...options,
  });
}

/** Update a single communication preference. */
export function useUpdateCommunicationPreference(
  options?: SpwigMutationOptions<CommunicationPreference, CommunicationPreferenceUpdate>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CommunicationPreference, SpwigError, CommunicationPreferenceUpdate>({
    mutationFn: (data) => client.account.updateCommunicationPreference(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.communicationPreferences });
    },
    ...options,
  });
}

/** Export all user preferences and data (GDPR compliance). */
export function useExportPreferences(options?: SpwigMutationOptions<Record<string, unknown>, void>) {
  const client = useSpwig();
  return useMutation<Record<string, unknown>, SpwigError, void>({
    mutationFn: () => client.account.exportPreferences(),
    ...options,
  });
}

/** Update dashboard display preferences. */
export function useUpdatePreferences(
  options?: SpwigMutationOptions<DashboardPreferences, Partial<DashboardPreferences>>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<DashboardPreferences, SpwigError, Partial<DashboardPreferences>>({
    mutationFn: (data) => client.account.updatePreferences(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.preferences });
    },
    ...options,
  });
}

/** Recalculate customer metrics (lifetime value, etc.). */
export function useRefreshMetrics(options?: SpwigMutationOptions<CustomerProfile, void>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CustomerProfile, SpwigError, void>({
    mutationFn: () => client.account.refreshMetrics(),
    onSuccess: (data) => {
      queryClient.setQueryData(spwigKeys.account.profile, data);
    },
    ...options,
  });
}

/** Bulk update multiple communication preferences. */
export function useBulkUpdateCommunicationPreferences(
  options?: SpwigMutationOptions<CommunicationPreference, CommunicationPreferenceUpdate[]>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<CommunicationPreference, SpwigError, CommunicationPreferenceUpdate[]>({
    mutationFn: (data) => client.account.bulkUpdateCommunicationPreferences(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.communicationPreferences });
    },
    ...options,
  });
}

/** Unsubscribe from all communications (one-click unsubscribe). */
export function useUnsubscribeAll(options?: SpwigMutationOptions<void, void>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, void>({
    mutationFn: () => client.account.unsubscribeAll(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.communicationPreferences });
    },
    ...options,
  });
}
