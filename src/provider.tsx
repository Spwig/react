import React, { useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SpwigClient, type SpwigConfig } from '@spwig/sdk';
import { SpwigContext } from './context.js';

export interface SpwigProviderProps {
  /** Pre-constructed SpwigClient instance. Mutually exclusive with `config`. */
  client?: SpwigClient;
  /** Configuration to construct a new SpwigClient. Mutually exclusive with `client`. */
  config?: SpwigConfig;
  /** Optional pre-configured QueryClient. If not provided, one is created with sensible defaults. */
  queryClient?: QueryClient;
  children: React.ReactNode;
}

/** Provides the SpwigClient and QueryClient to all child hooks. */
export function SpwigProvider({ client, config, queryClient, children }: SpwigProviderProps) {
  const spwigClient = useMemo(() => {
    if (client) return client;
    if (config) return new SpwigClient(config);
    throw new Error('SpwigProvider requires either a `client` or `config` prop');
  }, [client, config]);

  const qc = useMemo(
    () =>
      queryClient ??
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            gcTime: 5 * 60_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
    [queryClient],
  );

  return (
    <QueryClientProvider client={qc}>
      <SpwigContext.Provider value={{ client: spwigClient }}>
        {children}
      </SpwigContext.Provider>
    </QueryClientProvider>
  );
}
