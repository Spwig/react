import React from 'react';
import { QueryClient } from '@tanstack/react-query';
import { renderHook, type RenderHookOptions } from '@testing-library/react';
import type { SpwigClient } from '@spwig/sdk';
import { SpwigProvider } from '../provider.js';

/**
 * Render a hook inside a real SpwigProvider + QueryClient, backed by a mock
 * SpwigClient. Because the hooks are thin wrappers over client methods, a mock
 * whose methods are spies lets us assert (a) the right client method is called
 * with the right args, and (b) its result flows back through React Query — with
 * no network and no server.
 *
 * Pass a partial client shape; only the modules/methods the hook touches need
 * to exist. Retries are off so rejected mutations/queries settle immediately.
 */
export function renderSpwigHook<Result, Props>(
  callback: (props: Props) => Result,
  mockClient: DeepPartial<SpwigClient>,
  options?: Omit<RenderHookOptions<Props>, 'wrapper'>,
) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false },
    },
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <SpwigProvider client={mockClient as SpwigClient} queryClient={queryClient}>
      {children}
    </SpwigProvider>
  );

  return renderHook(callback, { wrapper, ...options });
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
