import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AppSettings,
  LanguagesResponse,
  AdminDevice,
  DeviceRegistrationInput,
  PushTokenUpdateInput,
  NotificationPreferencesInput,
  AdminSession,
  BrandingSettings,
  BrandingSettingsUpdateInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch app settings (user, store, notifications). */
export function useAdminSettings(options?: SpwigQueryOptions<AppSettings>) {
  const client = useSpwig();
  return useQuery<AppSettings, SpwigError>({
    queryKey: spwigKeys.admin.settings.settings,
    queryFn: () => client.admin.settings.getSettings(),
    ...options,
  });
}

/** Fetch available languages. */
export function useAdminLanguages(options?: SpwigQueryOptions<LanguagesResponse>) {
  const client = useSpwig();
  return useQuery<LanguagesResponse, SpwigError>({
    queryKey: spwigKeys.admin.settings.languages,
    queryFn: () => client.admin.settings.getLanguages(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch registered devices. */
export function useAdminDevices(options?: SpwigQueryOptions<AdminDevice[]>) {
  const client = useSpwig();
  return useQuery<AdminDevice[], SpwigError>({
    queryKey: spwigKeys.admin.settings.devices,
    queryFn: () => client.admin.settings.listDevices(),
    ...options,
  });
}

/** Register a new device. */
export function useAdminRegisterDevice(options?: SpwigMutationOptions<AdminDevice, DeviceRegistrationInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminDevice, SpwigError, DeviceRegistrationInput>({
    mutationFn: (data) => client.admin.settings.registerDevice(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.settings.devices });
    },
    ...options,
  });
}

/** Unregister a device. */
export function useAdminUnregisterDevice(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string>({
    mutationFn: (deviceId) => client.admin.settings.unregisterDevice(deviceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.settings.devices });
    },
    ...options,
  });
}

/** Update push notification token. */
export function useAdminUpdatePushToken(options?: SpwigMutationOptions<AdminDevice, PushTokenUpdateInput>) {
  const client = useSpwig();
  return useMutation<AdminDevice, SpwigError, PushTokenUpdateInput>({
    mutationFn: (data) => client.admin.settings.updatePushToken(data),
    ...options,
  });
}

/** Update notification preferences. */
export function useAdminUpdateNotifications(options?: SpwigMutationOptions<void, NotificationPreferencesInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, NotificationPreferencesInput>({
    mutationFn: (data) => client.admin.settings.updateNotifications(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.settings.settings });
    },
    ...options,
  });
}

/** Fetch active sessions. */
export function useAdminSessions(options?: SpwigQueryOptions<AdminSession[]>) {
  const client = useSpwig();
  return useQuery<AdminSession[], SpwigError>({
    queryKey: spwigKeys.admin.settings.sessions,
    queryFn: () => client.admin.settings.getSessions(),
    ...options,
  });
}

/** Revoke a session by device ID. */
export function useAdminRevokeSession(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string>({
    mutationFn: (deviceId) => client.admin.settings.revokeSession(deviceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.settings.sessions });
    },
    ...options,
  });
}

/** Fetch store branding settings. */
export function useAdminBranding(options?: SpwigQueryOptions<BrandingSettings>) {
  const client = useSpwig();
  return useQuery<BrandingSettings, SpwigError>({
    queryKey: spwigKeys.admin.settings.branding,
    queryFn: () => client.admin.settings.getBranding(),
    ...options,
  });
}

/** Update store branding settings. */
export function useAdminUpdateBranding(options?: SpwigMutationOptions<BrandingSettings, BrandingSettingsUpdateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<BrandingSettings, SpwigError, BrandingSettingsUpdateInput>({
    mutationFn: (data) => client.admin.settings.updateBranding(data),
    onSuccess: (data) => {
      queryClient.setQueryData(spwigKeys.admin.settings.branding, data);
    },
    ...options,
  });
}

/** Upload a new store logo. Pass a FormData with an 'image' field. */
export function useAdminUploadLogo(options?: SpwigMutationOptions<{ logo_url: string }, FormData>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<{ logo_url: string }, SpwigError, FormData>({
    mutationFn: (formData) => client.admin.settings.uploadLogo(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.settings.branding });
    },
    ...options,
  });
}
