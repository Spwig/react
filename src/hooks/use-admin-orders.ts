import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  OrderListResponse,
  AdminOrderListParams,
  OrderCounts,
  AdminOrderDetail,
  OrderStatusUpdateInput,
  TrackingUpdateInput,
  OrderCancelInput,
  OrderRefundInput,
  OrderNotesResponse,
  OrderNote,
  OrderNoteCreateInput,
  BatchDocumentsInput,
  BlobResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch admin orders with filtering and sorting. */
export function useAdminOrders(params?: AdminOrderListParams, options?: SpwigQueryOptions<OrderListResponse>) {
  const client = useSpwig();
  return useQuery<OrderListResponse, SpwigError>({
    queryKey: spwigKeys.admin.orders.list(params as Record<string, unknown>),
    queryFn: () => client.admin.orders.list(params),
    ...options,
  });
}

/** Fetch order count statistics by status. */
export function useAdminOrderCounts(options?: SpwigQueryOptions<OrderCounts>) {
  const client = useSpwig();
  return useQuery<OrderCounts, SpwigError>({
    queryKey: spwigKeys.admin.orders.counts,
    queryFn: () => client.admin.orders.getCounts(),
    ...options,
  });
}

/** Fetch full admin order details. */
export function useAdminOrder(orderNumber: string, options?: SpwigQueryOptions<AdminOrderDetail>) {
  const client = useSpwig();
  return useQuery<AdminOrderDetail, SpwigError>({
    queryKey: spwigKeys.admin.orders.detail(orderNumber),
    queryFn: () => client.admin.orders.get(orderNumber),
    enabled: !!orderNumber,
    ...options,
  });
}

/** Update an order's status. */
export function useAdminUpdateOrderStatus(
  options?: SpwigMutationOptions<AdminOrderDetail, { orderNumber: string; data: OrderStatusUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminOrderDetail, SpwigError, { orderNumber: string; data: OrderStatusUpdateInput }>({
    mutationFn: ({ orderNumber, data }) => client.admin.orders.updateStatus(orderNumber, data),
    onSuccess: (data, { orderNumber }) => {
      queryClient.setQueryData(spwigKeys.admin.orders.detail(orderNumber), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.all });
    },
    ...options,
  });
}

/** Update order tracking information. */
export function useAdminUpdateTracking(
  options?: SpwigMutationOptions<AdminOrderDetail, { orderNumber: string; data: TrackingUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminOrderDetail, SpwigError, { orderNumber: string; data: TrackingUpdateInput }>({
    mutationFn: ({ orderNumber, data }) => client.admin.orders.updateTracking(orderNumber, data),
    onSuccess: (data, { orderNumber }) => {
      queryClient.setQueryData(spwigKeys.admin.orders.detail(orderNumber), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.all });
    },
    ...options,
  });
}

/** Cancel an order. */
export function useAdminCancelOrder(
  options?: SpwigMutationOptions<AdminOrderDetail, { orderNumber: string; data?: OrderCancelInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminOrderDetail, SpwigError, { orderNumber: string; data?: OrderCancelInput }>({
    mutationFn: ({ orderNumber, data }) => client.admin.orders.cancel(orderNumber, data),
    onSuccess: (data, { orderNumber }) => {
      queryClient.setQueryData(spwigKeys.admin.orders.detail(orderNumber), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.all });
    },
    ...options,
  });
}

/** Initiate an order refund. */
export function useAdminRefundOrder(
  options?: SpwigMutationOptions<AdminOrderDetail, { orderNumber: string; data?: OrderRefundInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminOrderDetail, SpwigError, { orderNumber: string; data?: OrderRefundInput }>({
    mutationFn: ({ orderNumber, data }) => client.admin.orders.refund(orderNumber, data),
    onSuccess: (data, { orderNumber }) => {
      queryClient.setQueryData(spwigKeys.admin.orders.detail(orderNumber), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.all });
    },
    ...options,
  });
}

/** Fetch order notes. */
export function useAdminOrderNotes(orderNumber: string, options?: SpwigQueryOptions<OrderNotesResponse>) {
  const client = useSpwig();
  return useQuery<OrderNotesResponse, SpwigError>({
    queryKey: spwigKeys.admin.orders.notes(orderNumber),
    queryFn: () => client.admin.orders.getNotes(orderNumber),
    enabled: !!orderNumber,
    ...options,
  });
}

/** Add a note to an order. */
export function useAdminAddOrderNote(
  options?: SpwigMutationOptions<OrderNote, { orderNumber: string; data: OrderNoteCreateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<OrderNote, SpwigError, { orderNumber: string; data: OrderNoteCreateInput }>({
    mutationFn: ({ orderNumber, data }) => client.admin.orders.addNote(orderNumber, data),
    onSuccess: (_, { orderNumber }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.orders.notes(orderNumber) });
    },
    ...options,
  });
}

/** Download invoice PDF for an order. */
export function useAdminInvoicePdf(options?: SpwigMutationOptions<BlobResponse, string>) {
  const client = useSpwig();
  return useMutation<BlobResponse, SpwigError, string>({
    mutationFn: (orderNumber) => client.admin.orders.getInvoicePdf(orderNumber),
    ...options,
  });
}

/** Download packing slip PDF for an order. */
export function useAdminPackingSlipPdf(options?: SpwigMutationOptions<BlobResponse, string>) {
  const client = useSpwig();
  return useMutation<BlobResponse, SpwigError, string>({
    mutationFn: (orderNumber) => client.admin.orders.getPackingSlipPdf(orderNumber),
    ...options,
  });
}

/** Download pick list PDF for an order. */
export function useAdminPickListPdf(options?: SpwigMutationOptions<BlobResponse, string>) {
  const client = useSpwig();
  return useMutation<BlobResponse, SpwigError, string>({
    mutationFn: (orderNumber) => client.admin.orders.getPickListPdf(orderNumber),
    ...options,
  });
}

/** Download batch documents as a ZIP file for multiple orders. */
export function useAdminBatchDocuments(options?: SpwigMutationOptions<BlobResponse, BatchDocumentsInput>) {
  const client = useSpwig();
  return useMutation<BlobResponse, SpwigError, BatchDocumentsInput>({
    mutationFn: (data) => client.admin.orders.getBatchDocuments(data),
    ...options,
  });
}
