import { useCallback, useEffect, useState } from 'react';
import { loadConfig } from '@tiaui/config';
import type { TiaConfig } from '@tiaui/config';
import { tiaAllowlists } from '@tiaui/ui';
import { emptyConfig } from './configEdits';
import type { ConfigUpdate } from './configEdits';

/** One versioned key: a future incompatible format uses a new key instead of breaking this one. */
export const STORAGE_KEY = 'tiaui.playground.config.v1';
const SAVE_DELAY_MS = 400;

/** The saved config, or defaults when nothing (or nothing valid) is saved. */
export function loadSavedConfig(storage: Storage = localStorage): TiaConfig {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return emptyConfig();
  const result = loadConfig(raw, { allowlists: tiaAllowlists });
  return result.ok ? result.config : emptyConfig();
}

/** Playground config with debounced browser autosave and a "Reset all". */
export function usePlaygroundConfig(storage: Storage = localStorage) {
  const [config, setConfig] = useState(() => loadSavedConfig(storage));
  useEffect(() => {
    const timer = setTimeout(
      () => storage.setItem(STORAGE_KEY, JSON.stringify(config)),
      SAVE_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [config, storage]);
  const update: ConfigUpdate = useCallback((edit) => setConfig((current) => edit(current)), []);
  const resetAll = useCallback(() => {
    storage.removeItem(STORAGE_KEY);
    setConfig(emptyConfig());
  }, [storage]);
  return { config, update, resetAll };
}
