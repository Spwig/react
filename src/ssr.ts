import { QueryClient, dehydrate } from '@tanstack/react-query';
import { SpwigClient, type SpwigConfig, type ProductListParams } from '@spwig/sdk';
import { spwigKeys } from './query-keys.js';

export { dehydrate, HydrationBoundary } from '@tanstack/react-query';

/** Create a SpwigClient for server-side use (getServerSideProps, Server Components, etc.). */
export function createServerClient(config: SpwigConfig): SpwigClient {
  return new SpwigClient(config);
}

/** Prefetch a single product by slug. Returns dehydrated state for HydrationBoundary. */
export async function prefetchProduct(config: SpwigConfig, slug: string, existingQueryClient?: QueryClient) {
  const queryClient = existingQueryClient ?? new QueryClient();
  const client = createServerClient(config);

  await queryClient.prefetchQuery({
    queryKey: spwigKeys.catalog.products.detail(slug),
    queryFn: () => client.catalog.products.get(slug),
  });

  return { dehydratedState: dehydrate(queryClient), queryClient };
}

/** Prefetch a product listing. Returns dehydrated state for HydrationBoundary. */
export async function prefetchProducts(config: SpwigConfig, params?: ProductListParams, existingQueryClient?: QueryClient) {
  const queryClient = existingQueryClient ?? new QueryClient();
  const client = createServerClient(config);

  await queryClient.prefetchQuery({
    queryKey: spwigKeys.catalog.products.list(params as Record<string, unknown>),
    queryFn: () => client.catalog.products.list(params),
  });

  return { dehydratedState: dehydrate(queryClient), queryClient };
}

/** Prefetch store info (useful for layout/header). Returns dehydrated state for HydrationBoundary. */
export async function prefetchStoreInfo(config: SpwigConfig, existingQueryClient?: QueryClient) {
  const queryClient = existingQueryClient ?? new QueryClient();
  const client = createServerClient(config);

  await queryClient.prefetchQuery({
    queryKey: spwigKeys.store.info,
    queryFn: () => client.store.getInfo(),
  });

  return { dehydratedState: dehydrate(queryClient), queryClient };
}

/** Generic prefetch helper for any query. Use for custom SSR prefetching. */
export async function prefetchSpwigQuery<T>(
  config: SpwigConfig,
  queryKey: readonly unknown[],
  queryFn: (client: SpwigClient) => Promise<T>,
  existingQueryClient?: QueryClient,
) {
  const queryClient = existingQueryClient ?? new QueryClient();
  const client = createServerClient(config);

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => queryFn(client),
  });

  return { dehydratedState: dehydrate(queryClient), queryClient };
}
