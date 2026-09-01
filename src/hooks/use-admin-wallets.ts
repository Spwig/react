import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AdminWallet,
  AdminWalletListParams,
  AdminWalletDetail,
  AdminWalletTransaction,
  AdminTransactionListParams,
  WalletCreditInput,
  WalletDebitInput,
  WalletAdjustInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch all customer wallets. */
export function useAdminWallets(params?: AdminWalletListParams, options?: SpwigQueryOptions<AdminWallet[]>) {
  const client = useSpwig();
  return useQuery<AdminWallet[], SpwigError>({
    queryKey: spwigKeys.admin.wallets.list(params as Record<string, unknown>),
    queryFn: () => client.admin.wallets.list(params),
    ...options,
  });
}

/** Fetch full wallet details. */
export function useAdminWallet(walletId: number, options?: SpwigQueryOptions<AdminWalletDetail>) {
  const client = useSpwig();
  return useQuery<AdminWalletDetail, SpwigError>({
    queryKey: spwigKeys.admin.wallets.detail(walletId),
    queryFn: () => client.admin.wallets.get(walletId),
    enabled: walletId > 0,
    ...options,
  });
}

/** Manually credit a customer wallet. */
export function useAdminCreditWallet(
  options?: SpwigMutationOptions<AdminWalletTransaction, { walletId: number; data: WalletCreditInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminWalletTransaction, SpwigError, { walletId: number; data: WalletCreditInput }>({
    mutationFn: ({ walletId, data }) => client.admin.wallets.credit(walletId, data),
    onSuccess: (_, { walletId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.wallets.detail(walletId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.wallets.transactions.all });
    },
    ...options,
  });
}

/** Manually debit a customer wallet. */
export function useAdminDebitWallet(
  options?: SpwigMutationOptions<AdminWalletTransaction, { walletId: number; data: WalletDebitInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminWalletTransaction, SpwigError, { walletId: number; data: WalletDebitInput }>({
    mutationFn: ({ walletId, data }) => client.admin.wallets.debit(walletId, data),
    onSuccess: (_, { walletId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.wallets.detail(walletId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.wallets.transactions.all });
    },
    ...options,
  });
}

/** Post a signed staff balance correction (`direction` raises or lowers the balance). */
export function useAdminAdjustWallet(
  options?: SpwigMutationOptions<AdminWalletTransaction, { walletId: number; data: WalletAdjustInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminWalletTransaction, SpwigError, { walletId: number; data: WalletAdjustInput }>({
    mutationFn: ({ walletId, data }) => client.admin.wallets.adjust(walletId, data),
    onSuccess: () => {
      // An adjustment changes the balance shown in both the list and the detail
      // (and adds a ledger row), so invalidate the whole wallets subtree.
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.wallets.all });
    },
    ...options,
  });
}

/** Toggle wallet freeze state. */
export function useAdminFreezeWallet(options?: SpwigMutationOptions<AdminWalletDetail, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminWalletDetail, SpwigError, number>({
    mutationFn: (walletId) => client.admin.wallets.freeze(walletId),
    onSuccess: (data, walletId) => {
      queryClient.setQueryData(spwigKeys.admin.wallets.detail(walletId), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.wallets.all });
    },
    ...options,
  });
}

/** Fetch all transactions across all customers. */
export function useAdminTransactions(
  params?: AdminTransactionListParams,
  options?: SpwigQueryOptions<AdminWalletTransaction[]>,
) {
  const client = useSpwig();
  return useQuery<AdminWalletTransaction[], SpwigError>({
    queryKey: spwigKeys.admin.wallets.transactions.list(params as Record<string, unknown>),
    queryFn: () => client.admin.wallets.listTransactions(params),
    ...options,
  });
}

/** Fetch a single transaction detail. */
export function useAdminTransaction(transactionId: number, options?: SpwigQueryOptions<AdminWalletTransaction>) {
  const client = useSpwig();
  return useQuery<AdminWalletTransaction, SpwigError>({
    queryKey: spwigKeys.admin.wallets.transactions.detail(transactionId),
    queryFn: () => client.admin.wallets.getTransaction(transactionId),
    enabled: transactionId > 0,
    ...options,
  });
}
