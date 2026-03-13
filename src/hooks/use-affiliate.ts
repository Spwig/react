import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AffiliateProgram,
  Affiliate,
  AffiliateLink,
  CreateAffiliateLinkInput,
  Commission,
  Payout,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch available affiliate programs. */
export function useAffiliatePrograms(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<AffiliateProgram>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AffiliateProgram>, SpwigError>({
    queryKey: spwigKeys.affiliate.programs.list(params as Record<string, unknown>),
    queryFn: () => client.affiliate.listPrograms(params),
    ...options,
  });
}

/** Fetch a single affiliate program by ID. */
export function useAffiliateProgram(id: number, options?: SpwigQueryOptions<AffiliateProgram>) {
  const client = useSpwig();
  return useQuery<AffiliateProgram, SpwigError>({
    queryKey: spwigKeys.affiliate.programs.detail(id),
    queryFn: () => client.affiliate.getProgram(id),
    enabled: id > 0,
    ...options,
  });
}

/** Join an affiliate program. */
export function useJoinAffiliate(
  options?: SpwigMutationOptions<
    Affiliate,
    { program: number; payment_email: string; company_name?: string; website?: string; payment_method?: string }
  >,
) {
  const client = useSpwig();
  return useMutation<
    Affiliate,
    SpwigError,
    { program: number; payment_email: string; company_name?: string; website?: string; payment_method?: string }
  >({
    mutationFn: (data) => client.affiliate.join(data),
    ...options,
  });
}

/** Fetch affiliate links. */
export function useAffiliateLinks(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<AffiliateLink>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AffiliateLink>, SpwigError>({
    queryKey: spwigKeys.affiliate.links.list(params as Record<string, unknown>),
    queryFn: () => client.affiliate.listLinks(params),
    ...options,
  });
}

/** Create a new affiliate link. */
export function useCreateAffiliateLink(options?: SpwigMutationOptions<AffiliateLink, CreateAffiliateLinkInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AffiliateLink, SpwigError, CreateAffiliateLinkInput>({
    mutationFn: (data) => client.affiliate.createLink(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.affiliate.links.all });
    },
    ...options,
  });
}

/** Fetch affiliate commissions. */
export function useAffiliateCommissions(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Commission>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Commission>, SpwigError>({
    queryKey: spwigKeys.affiliate.commissions.list(params as Record<string, unknown>),
    queryFn: () => client.affiliate.listCommissions(params),
    ...options,
  });
}

/** Fetch affiliate payouts. */
export function useAffiliatePayouts(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Payout>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Payout>, SpwigError>({
    queryKey: spwigKeys.affiliate.payouts.list(params as Record<string, unknown>),
    queryFn: () => client.affiliate.listPayouts(params),
    ...options,
  });
}

/** Fetch a single affiliate record by ID. */
export function useAffiliate(id: number, options?: SpwigQueryOptions<Affiliate>) {
  const client = useSpwig();
  return useQuery<Affiliate, SpwigError>({
    queryKey: spwigKeys.affiliate.affiliateDetail(id),
    queryFn: () => client.affiliate.getAffiliate(id),
    enabled: id > 0,
    ...options,
  });
}

/** Fetch a single affiliate link by ID. */
export function useAffiliateLink(id: number, options?: SpwigQueryOptions<AffiliateLink>) {
  const client = useSpwig();
  return useQuery<AffiliateLink, SpwigError>({
    queryKey: spwigKeys.affiliate.links.detail(id),
    queryFn: () => client.affiliate.getLink(id),
    enabled: id > 0,
    ...options,
  });
}

/** Fetch a single commission by ID. */
export function useAffiliateCommission(id: number, options?: SpwigQueryOptions<Commission>) {
  const client = useSpwig();
  return useQuery<Commission, SpwigError>({
    queryKey: ['affiliate', 'commissions', 'detail', id],
    queryFn: () => client.affiliate.getCommission(id),
    enabled: id > 0,
    ...options,
  });
}

/** Fetch a single payout by ID. */
export function useAffiliatePayout(id: number, options?: SpwigQueryOptions<Payout>) {
  const client = useSpwig();
  return useQuery<Payout, SpwigError>({
    queryKey: ['affiliate', 'payouts', 'detail', id],
    queryFn: () => client.affiliate.getPayout(id),
    enabled: id > 0,
    ...options,
  });
}
