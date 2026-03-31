import { useQuery } from '@tanstack/react-query';
import type {
  Shipment,
  TrackingEvent,
  Carrier,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** List shipments for the current customer. */
export function useShipments(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<Shipment>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Shipment>, SpwigError>({
    queryKey: spwigKeys.shipping.list(params),
    queryFn: () => client.shipping.list(params),
    ...options,
  });
}

/** Get a specific shipment by ID. */
export function useShipment(id: number, options?: SpwigQueryOptions<Shipment>) {
  const client = useSpwig();
  return useQuery<Shipment, SpwigError>({
    queryKey: spwigKeys.shipping.detail(id),
    queryFn: () => client.shipping.get(id),
    ...options,
  });
}

/** Get shipments for a specific order. */
export function useOrderShipments(orderId: number, options?: SpwigQueryOptions<Shipment[]>) {
  const client = useSpwig();
  return useQuery<Shipment[], SpwigError>({
    queryKey: spwigKeys.shipping.byOrder(orderId),
    queryFn: () => client.shipping.getByOrder(orderId),
    ...options,
  });
}

/** Get tracking events for a shipment. */
export function useShipmentTracking(shipmentId: number, options?: SpwigQueryOptions<TrackingEvent[]>) {
  const client = useSpwig();
  return useQuery<TrackingEvent[], SpwigError>({
    queryKey: spwigKeys.shipping.tracking(shipmentId),
    queryFn: () => client.shipping.getTracking(shipmentId),
    refetchInterval: 60_000, // Poll every 60s for tracking updates
    ...options,
  });
}

/** List available shipping carriers. */
export function useCarriers(options?: SpwigQueryOptions<Carrier[]>) {
  const client = useSpwig();
  return useQuery<Carrier[], SpwigError>({
    queryKey: spwigKeys.shipping.carriers,
    queryFn: () => client.shipping.getCarriers(),
    staleTime: 300_000,
    ...options,
  });
}

/** Get a specific carrier by ID. */
export function useCarrier(id: number, options?: SpwigQueryOptions<Carrier>) {
  const client = useSpwig();
  return useQuery<Carrier, SpwigError>({
    queryKey: [...spwigKeys.shipping.carriers, id] as const,
    queryFn: () => client.shipping.getCarrier(id),
    staleTime: 300_000,
    ...options,
  });
}
