import { createContext, useContext } from 'react';
import type { SpwigClient } from '@spwig/sdk';

export interface SpwigContextValue {
  client: SpwigClient;
}

export const SpwigContext = createContext<SpwigContextValue | null>(null);

/** Get the SpwigClient instance from the nearest SpwigProvider. */
export function useSpwig(): SpwigClient {
  const ctx = useContext(SpwigContext);
  if (!ctx) {
    throw new Error('useSpwig must be used within a <SpwigProvider>');
  }
  return ctx.client;
}
