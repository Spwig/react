import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  Order,
  OrderListParams,
  ReturnRequest,
  CreateReturnInput,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch a paginated list of customer orders. */
export function useOrders(params?: OrderListParams, options?: SpwigQueryOptions<PaginatedResponse<Order>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Order>, SpwigError>({
    queryKey: spwigKeys.orders.list(params as Record<string, unknown>),
    queryFn: () => client.orders.list(params),
    ...options,
  });
}

/** Fetch a single order by ID. */
export function useOrder(id: number, options?: SpwigQueryOptions<Order>) {
  const client = useSpwig();
  return useQuery<Order, SpwigError>({
    queryKey: spwigKeys.orders.detail(id),
    queryFn: () => client.orders.get(id),
    enabled: id > 0,
    ...options,
  });
}

/** Fetch return requests. */
export function useReturns(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<ReturnRequest>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<ReturnRequest>, SpwigError>({
    queryKey: spwigKeys.orders.returns.list(params as Record<string, unknown>),
    queryFn: () => client.orders.listReturns(params),
    ...options,
  });
}

/** Fetch a single return request by ID. */
export function useReturn(id: number, options?: SpwigQueryOptions<ReturnRequest>) {
  const client = useSpwig();
  return useQuery<ReturnRequest, SpwigError>({
    queryKey: spwigKeys.orders.returns.detail(id),
    queryFn: () => client.orders.getReturn(id),
    enabled: id > 0,
    ...options,
  });
}

/** Create a return request. */
export function useCreateReturn(options?: SpwigMutationOptions<ReturnRequest, CreateReturnInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<ReturnRequest, SpwigError, CreateReturnInput>({
    mutationFn: (data) => client.orders.createReturn(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.orders.returns.all });
    },
    ...options,
  });
}
