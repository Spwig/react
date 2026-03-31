import { useQuery } from '@tanstack/react-query';
import type { HealthStatus, DetailedHealthStatus, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

/** Basic health check — returns 200 if the backend is responding. */
export function useHealthCheck(options?: SpwigQueryOptions<HealthStatus>) {
  const client = useSpwig();
  return useQuery<HealthStatus, SpwigError>({
    queryKey: spwigKeys.health.check,
    queryFn: () => client.health.check(),
    staleTime: 10_000,
    ...options,
  });
}

/** Detailed health check — database, cache, celery, storage. Requires staff auth. */
export function useDetailedHealth(options?: SpwigQueryOptions<DetailedHealthStatus>) {
  const client = useSpwig();
  return useQuery<DetailedHealthStatus, SpwigError>({
    queryKey: spwigKeys.health.detailed,
    queryFn: () => client.health.detailed(),
    staleTime: 10_000,
    ...options,
  });
}

/** Kubernetes liveness probe. */
export function useLivenessProbe(options?: SpwigQueryOptions<HealthStatus>) {
  const client = useSpwig();
  return useQuery<HealthStatus, SpwigError>({
    queryKey: spwigKeys.health.live,
    queryFn: () => client.health.live(),
    staleTime: 5_000,
    ...options,
  });
}

/** Kubernetes readiness probe. */
export function useReadinessProbe(options?: SpwigQueryOptions<HealthStatus>) {
  const client = useSpwig();
  return useQuery<HealthStatus, SpwigError>({
    queryKey: spwigKeys.health.ready,
    queryFn: () => client.health.ready(),
    staleTime: 5_000,
    ...options,
  });
}
