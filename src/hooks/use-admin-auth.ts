import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  StaffLoginInput,
  StaffLoginResponse,
  TwoFactorRequiredResponse,
  TwoFactorVerifyInput,
  RefreshTokenInput,
  TokenResponse,
  LogoutInput,
  StaffProfile,
  AdminPasswordResetInput,
  AdminPasswordResetConfirmInput,
  SsoConfig,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Login with staff credentials. May return 2FA challenge or full login response. */
export function useAdminLogin(
  options?: SpwigMutationOptions<StaffLoginResponse | TwoFactorRequiredResponse, StaffLoginInput>,
) {
  const client = useSpwig();
  return useMutation<StaffLoginResponse | TwoFactorRequiredResponse, SpwigError, StaffLoginInput>({
    mutationFn: (data) => client.admin.auth.login(data),
    ...options,
  });
}

/** Verify a 2FA code after admin login. */
export function useAdminVerify2fa(options?: SpwigMutationOptions<StaffLoginResponse, TwoFactorVerifyInput>) {
  const client = useSpwig();
  return useMutation<StaffLoginResponse, SpwigError, TwoFactorVerifyInput>({
    mutationFn: (data) => client.admin.auth.verify2fa(data),
    ...options,
  });
}

/** Refresh an expired admin access token. */
export function useAdminRefreshToken(
  options?: SpwigMutationOptions<{ tokens: TokenResponse }, RefreshTokenInput>,
) {
  const client = useSpwig();
  return useMutation<{ tokens: TokenResponse }, SpwigError, RefreshTokenInput>({
    mutationFn: (data) => client.admin.auth.refreshToken(data),
    ...options,
  });
}

/** Logout and invalidate admin tokens. */
export function useAdminLogout(options?: SpwigMutationOptions<void, LogoutInput | undefined>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, LogoutInput | undefined>({
    mutationFn: (data) => client.admin.auth.logout(data),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: spwigKeys.admin.all });
    },
    ...options,
  });
}

/** Fetch the authenticated staff member's profile. */
export function useAdminProfile(options?: SpwigQueryOptions<StaffProfile>) {
  const client = useSpwig();
  return useQuery<StaffProfile, SpwigError>({
    queryKey: spwigKeys.admin.auth.profile,
    queryFn: () => client.admin.auth.getProfile(),
    ...options,
  });
}

/** Request a staff password reset email. */
export function useAdminRequestPasswordReset(
  options?: SpwigMutationOptions<void, AdminPasswordResetInput>,
) {
  const client = useSpwig();
  return useMutation<void, SpwigError, AdminPasswordResetInput>({
    mutationFn: (data) => client.admin.auth.requestPasswordReset(data),
    ...options,
  });
}

/** Confirm a staff password reset with token. */
export function useAdminConfirmPasswordReset(
  options?: SpwigMutationOptions<void, AdminPasswordResetConfirmInput>,
) {
  const client = useSpwig();
  return useMutation<void, SpwigError, AdminPasswordResetConfirmInput>({
    mutationFn: (data) => client.admin.auth.confirmPasswordReset(data),
    ...options,
  });
}

/** Fetch SSO configuration. */
export function useAdminSsoConfig(options?: SpwigQueryOptions<SsoConfig>) {
  const client = useSpwig();
  return useQuery<SsoConfig, SpwigError>({
    queryKey: spwigKeys.admin.auth.ssoConfig,
    queryFn: () => client.admin.auth.getSsoConfig(),
    ...options,
  });
}
