import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AdminCarrier,
  CarrierInput,
  AdminShipment,
  ShipmentCreateInput,
  AdminTrackingEvent,
  ProviderAccount,
  ProviderAccountCreateInput,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

// ─── Carriers ────────────────────────────────────────────────────────────────

/** List all carriers. */
export function useAdminCarriers(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminCarrier>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminCarrier>, SpwigError>({
    queryKey: spwigKeys.admin.shipping.carriers.list(params),
    queryFn: () => client.admin.shipping.carriers.list(params),
    ...options,
  });
}

/** Get a carrier by ID. */
export function useAdminCarrier(id: number, options?: SpwigQueryOptions<AdminCarrier>) {
  const client = useSpwig();
  return useQuery<AdminCarrier, SpwigError>({
    queryKey: spwigKeys.admin.shipping.carriers.detail(id),
    queryFn: () => client.admin.shipping.carriers.get(id),
    ...options,
  });
}

/** Create a carrier. */
export function useAdminCreateCarrier() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminCarrier, SpwigError, CarrierInput>({
    mutationFn: (data) => client.admin.shipping.carriers.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.shipping.carriers.all });
    },
  });
}

/** Update a carrier. */
export function useAdminUpdateCarrier() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminCarrier, SpwigError, { id: number; data: Partial<CarrierInput> }>({
    mutationFn: ({ id, data }) => client.admin.shipping.carriers.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.shipping.carriers.all });
    },
  });
}

/** Delete a carrier. */
export function useAdminDeleteCarrier() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.admin.shipping.carriers.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.shipping.carriers.all });
    },
  });
}

// ─── Shipments ───────────────────────────────────────────────────────────────

/** List shipments. */
export function useAdminShipments(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminShipment>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminShipment>, SpwigError>({
    queryKey: spwigKeys.admin.shipping.shipments.list(params),
    queryFn: () => client.admin.shipping.shipments.list(params),
    ...options,
  });
}

/** Get a shipment by ID. */
export function useAdminShipment(id: number, options?: SpwigQueryOptions<AdminShipment>) {
  const client = useSpwig();
  return useQuery<AdminShipment, SpwigError>({
    queryKey: spwigKeys.admin.shipping.shipments.detail(id),
    queryFn: () => client.admin.shipping.shipments.get(id),
    ...options,
  });
}

/** Create a shipment. */
export function useAdminCreateShipment() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminShipment, SpwigError, ShipmentCreateInput>({
    mutationFn: (data) => client.admin.shipping.shipments.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.shipping.shipments.all });
    },
  });
}

/** Update a shipment. */
export function useAdminUpdateShipment() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminShipment, SpwigError, { id: number; data: Partial<ShipmentCreateInput> }>({
    mutationFn: ({ id, data }) => client.admin.shipping.shipments.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.shipping.shipments.all });
    },
  });
}

/** Get tracking events for a shipment. */
export function useAdminShipmentTracking(id: number, options?: SpwigQueryOptions<AdminTrackingEvent[]>) {
  const client = useSpwig();
  return useQuery<AdminTrackingEvent[], SpwigError>({
    queryKey: spwigKeys.admin.shipping.shipments.tracking(id),
    queryFn: () => client.admin.shipping.shipments.getTracking(id),
    ...options,
  });
}

// ─── Providers ───────────────────────────────────────────────────────────────

/** List shipping provider accounts. */
export function useAdminShippingProviders(options?: SpwigQueryOptions<ProviderAccount[]>) {
  const client = useSpwig();
  return useQuery<ProviderAccount[], SpwigError>({
    queryKey: spwigKeys.admin.shipping.providers,
    queryFn: () => client.admin.shipping.providers.list(),
    ...options,
  });
}

/** Create a shipping provider account. */
export function useAdminCreateShippingProvider() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<ProviderAccount, SpwigError, ProviderAccountCreateInput>({
    mutationFn: (data) => client.admin.shipping.providers.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.shipping.providers });
    },
  });
}

/** Test connection to a shipping provider. */
export function useAdminTestShippingProvider() {
  const client = useSpwig();
  return useMutation<{ success: boolean; message?: string }, SpwigError, number>({
    mutationFn: (id) => client.admin.shipping.providers.testConnection(id),
  });
}
