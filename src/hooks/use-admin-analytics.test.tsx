import { describe, it, expect, vi } from 'vitest';
import { waitFor } from '@testing-library/react';
import { useAdminTraffic } from './use-admin-analytics.js';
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
