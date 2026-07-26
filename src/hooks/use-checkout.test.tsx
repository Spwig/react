import { describe, it, expect, vi } from 'vitest';
import { waitFor } from '@testing-library/react';
import {
  useSetContact,
  useCheckoutSession,
  useAddGiftCardTender,
  useAddWalletTender,
  useRemoveTender,
  useCheckoutTenders,
} from './use-checkout.js';
import { renderSpwigHook } from '../test-utils/render-hook.js';

describe('useSetContact — 2.1.0', () => {
  it('calls checkout.setContact with the payload and returns the result', async () => {
    const result = { success: true, session: { id: 1 } };
    const setContact = vi.fn().mockResolvedValue(result);
    const { result: hook } = renderSpwigHook(() => useSetContact(), { checkout: { setContact } });

    hook.current.mutate({ email: 'a@b.com', first_name: 'A' });

    await waitFor(() => expect(hook.current.isSuccess).toBe(true));
    expect(setContact).toHaveBeenCalledWith({ email: 'a@b.com', first_name: 'A' });
    expect(hook.current.data).toEqual(result);
  });
});

describe('checkout tender hooks — reachable since 2.1.0 export fix', () => {
  it('useCheckoutTenders queries checkout.listTenders', async () => {
    const tenders = { success: true, amount_due: '0.00', tenders: [] };
    const listTenders = vi.fn().mockResolvedValue(tenders);
    const { result } = renderSpwigHook(() => useCheckoutTenders(), { checkout: { listTenders } });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(listTenders).toHaveBeenCalled();
    expect(result.current.data).toEqual(tenders);
  });

  it('useAddGiftCardTender forwards the code', async () => {
    const addGiftCardTender = vi.fn().mockResolvedValue({ success: true });
    const { result } = renderSpwigHook(() => useAddGiftCardTender(), { checkout: { addGiftCardTender } });

    result.current.mutate('GC-123');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(addGiftCardTender).toHaveBeenCalledWith('GC-123');
  });

  it('useAddWalletTender calls the wallet tender method', async () => {
    const addWalletTender = vi.fn().mockResolvedValue({ success: true });
    const { result } = renderSpwigHook(() => useAddWalletTender(), { checkout: { addWalletTender } });

    result.current.mutate();
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(addWalletTender).toHaveBeenCalled();
  });

  it('useRemoveTender forwards the tender id', async () => {
    const removeTender = vi.fn().mockResolvedValue({ success: true });
    const { result } = renderSpwigHook(() => useRemoveTender(), { checkout: { removeTender } });

    result.current.mutate('hold-9');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(removeTender).toHaveBeenCalledWith('hold-9');
  });
});

describe('useCheckoutSession', () => {
  it('surfaces a client error through React Query', async () => {
    const getSession = vi.fn().mockRejectedValue(new Error('boom'));
    const { result } = renderSpwigHook(() => useCheckoutSession(), { checkout: { getSession } });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBeInstanceOf(Error);
  });
});
