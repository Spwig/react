import { describe, it, expect, vi } from 'vitest';
import { waitFor } from '@testing-library/react';
import { useAdminTraffic, useAdminAttribution } from './use-admin-analytics.js';
import { renderSpwigHook } from '../test-utils/render-hook.js';

describe('useAdminTraffic — 2.1.0', () => {
  it('calls admin.analytics.getTraffic with params and returns the payload', async () => {
    const data = { period: '30_days', overview: { total_views: 10 } };
    const getTraffic = vi.fn().mockResolvedValue(data);
    const { result } = renderSpwigHook(
      () => useAdminTraffic({ period: '30_days' }),
      { admin: { analytics: { getTraffic } } },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getTraffic).toHaveBeenCalledWith({ period: '30_days' });
    expect(result.current.data).toEqual(data);
  });

  it('passes a custom date range through', async () => {
    const getTraffic = vi.fn().mockResolvedValue({});
    const params = { period: 'custom' as const, start_date: '2026-01-01', end_date: '2026-01-31' };
    const { result } = renderSpwigHook(() => useAdminTraffic(params), { admin: { analytics: { getTraffic } } });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getTraffic).toHaveBeenCalledWith(params);
  });
});

describe('useAdminAttribution — 2.4.0 (Spwig 1.8.0)', () => {
  it('calls admin.analytics.getAttribution with params and returns the payload', async () => {
    const data = {
      active_model: 'last_touch',
      currency: 'USD',
      totals: { attributed: 1200, orders: 15, avg_touches: 2.3 },
    };
    const getAttribution = vi.fn().mockResolvedValue(data);
    const { result } = renderSpwigHook(
      () => useAdminAttribution({ model: 'last_touch', period: 'last_30_days' }),
      { admin: { analytics: { getAttribution } } },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getAttribution).toHaveBeenCalledWith({ model: 'last_touch', period: 'last_30_days' });
    expect(result.current.data).toEqual(data);
  });
});
