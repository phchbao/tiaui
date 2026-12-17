import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { setAt } from '@tiaui/config';
import { loadSavedConfig, STORAGE_KEY, usePlaygroundConfig } from './usePlaygroundConfig';

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe('usePlaygroundConfig', () => {
  it('autosaves after a change and restores on the next visit', () => {
    vi.useFakeTimers();
    const first = renderHook(() => usePlaygroundConfig());
    act(() => first.result.current.update((c) => setAt(c, ['global', 'tokens', 'fontSize'], 16)));
    act(() => vi.advanceTimersByTime(500));
    first.unmount();
    const second = renderHook(() => usePlaygroundConfig());
    expect(second.result.current.config.global?.tokens?.fontSize).toBe(16);
  });

  it('resets everything and clears the saved copy', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ schemaVersion: 1, global: { tokens: { fontSize: 16 } } }),
    );
    const { result } = renderHook(() => usePlaygroundConfig());
    act(() => result.current.resetAll());
    expect(result.current.config).toEqual({ schemaVersion: 1 });
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('ignores a saved copy that is not a valid config', () => {
    localStorage.setItem(STORAGE_KEY, '{"schemaVersion": 99}');
    expect(loadSavedConfig()).toEqual({ schemaVersion: 1 });
  });
});
