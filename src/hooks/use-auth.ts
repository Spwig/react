import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
  PasswordResetInput,
  PasswordResetConfirmInput,
  ConvertGuestInput,
  OAuthProvider,
  AccountCreationContext,
  SmsVerificationInput,
  SmsVerifyInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Log in with username and password. Sets the auth token on success. */
export function useLogin(options?: SpwigMutationOptions<AuthResponse, LoginInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AuthResponse, SpwigError, LoginInput>({
    mutationFn: (data) => client.auth.login(data),
    onSuccess: (data) => {
      client.setToken(data.token);
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.profile });
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.wishlist.all });
    },
    ...options,
  });
}

/** Register a new customer account. Sets the auth token on success. */
export function useRegister(options?: SpwigMutationOptions<AuthResponse, RegisterInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AuthResponse, SpwigError, RegisterInput>({
    mutationFn: (data) => client.auth.register(data),
    onSuccess: (data) => {
      client.setToken(data.token);
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.profile });
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
    ...options,
  });
}

/** Log out and clear all user-specific cache entries. */
export function useLogout(options?: SpwigMutationOptions<void, void>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, void>({
    mutationFn: () => client.auth.logout(),
    onSuccess: () => {
      client.setToken(undefined);
      queryClient.removeQueries({ queryKey: spwigKeys.account.all });
      queryClient.removeQueries({ queryKey: spwigKeys.orders.all });
      queryClient.removeQueries({ queryKey: spwigKeys.wishlist.all });
      queryClient.removeQueries({ queryKey: spwigKeys.customer.all });
      queryClient.removeQueries({ queryKey: spwigKeys.loyalty.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.cart.all });
    },
    ...options,
  });
}

/** Request a password reset email. */
export function useRequestPasswordReset(options?: SpwigMutationOptions<void, PasswordResetInput>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, PasswordResetInput>({
    mutationFn: (data) => client.auth.requestPasswordReset(data),
    ...options,
  });
}

/** Confirm a password reset using the token from the email. */
export function useConfirmPasswordReset(
  options?: SpwigMutationOptions<void, { uidb64: string; token: string } & PasswordResetConfirmInput>,
) {
  const client = useSpwig();
  return useMutation<void, SpwigError, { uidb64: string; token: string } & PasswordResetConfirmInput>({
    mutationFn: ({ uidb64, token, ...data }) => client.auth.confirmPasswordReset(uidb64, token, data),
    ...options,
  });
}

/** Convert a guest session into a registered account. */
export function useConvertGuest(options?: SpwigMutationOptions<AuthResponse, ConvertGuestInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AuthResponse, SpwigError, ConvertGuestInput>({
    mutationFn: (data) => client.auth.convertGuest(data),
    onSuccess: (data) => {
      client.setToken(data.token);
      queryClient.invalidateQueries({ queryKey: spwigKeys.account.profile });
    },
    ...options,
  });
}

/** Fetch available social/OAuth login providers. */
export function useSocialProviders(options?: SpwigQueryOptions<OAuthProvider[]>) {
  const client = useSpwig();
  return useQuery<OAuthProvider[], SpwigError>({
    queryKey: spwigKeys.auth.socialProviders,
    queryFn: () => client.auth.getSocialProviders(),
    staleTime: Infinity,
    ...options,
  });
}

/** Fetch account creation context (password rules, available providers). */
export function useCreationContext(options?: SpwigQueryOptions<AccountCreationContext>) {
  const client = useSpwig();
  return useQuery<AccountCreationContext, SpwigError>({
    queryKey: spwigKeys.auth.creationContext,
    queryFn: () => client.auth.getCreationContext(),
    staleTime: Infinity,
    ...options,
  });
}

// ─── SMS Verification (TCPA double opt-in) ──────────────────────────────────

/** Send an SMS verification code to the provided phone number. */
export function useSendSmsVerification(options?: SpwigMutationOptions<void, SmsVerificationInput>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, SmsVerificationInput>({
    mutationFn: (data) => client.auth.sendSmsVerification(data),
    ...options,
  });
}

/** Verify an SMS code. */
export function useVerifySmsCode(options?: SpwigMutationOptions<void, SmsVerifyInput>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, SmsVerifyInput>({
    mutationFn: (data) => client.auth.verifySmsCode(data),
    ...options,
  });
}

/** Resend the SMS verification code. */
export function useResendSmsVerification(options?: SpwigMutationOptions<void, SmsVerificationInput>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, SmsVerificationInput>({
    mutationFn: (data) => client.auth.resendSmsVerification(data),
    ...options,
  });
}
