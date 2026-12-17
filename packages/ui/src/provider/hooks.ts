import { useCallback, useContext } from 'react';
import { interpolate, tiaBuiltinMessages } from '../i18n/builtinMessages';
import type { TiaParams } from '../i18n/builtinMessages';
import { TiaOverridesContext, TiaScreenContext, TiaTextContext } from './context';

/** Built-in default for a `tia.*` key in `lang`, falling back to English, then the key. */
export function builtinText(key: string, lang: string, params?: TiaParams): string {
  const values = tiaBuiltinMessages[key];
  return interpolate(values?.[lang] ?? values?.en ?? key, params);
}

/**
 * Text lookup for kit components: asks the host's `t` first and falls back to the built-in
 * default when the host has no translation (i.e. returns nothing or the key itself).
 */
export function useTiaText(): (key: string, params?: TiaParams) => string {
  const { lang, t } = useContext(TiaTextContext);
  return useCallback(
    (key, params) => {
      const fromHost = t?.(key, params);
      return fromHost && fromHost !== key ? fromHost : builtinText(key, lang, params);
    },
    [lang, t],
  );
}

export const useTiaLang = (): string => useContext(TiaTextContext).lang;

export interface TiaInstanceProps {
  /** Stable instance id used by customization (layer 3) and by the playground to locate it. */
  tiaId?: string;
}

/** Merges customization over a component's own props; customization wins. */
export function useTiaOverrides<P extends TiaInstanceProps>(component: string, props: P): P {
  const resolve = useContext(TiaOverridesContext);
  const screenId = useContext(TiaScreenContext);
  const overrides = resolve?.({ tiaId: props.tiaId, component, screenId }) ?? {};
  return { ...props, ...overrides };
}

/** DOM attributes that mark a rendered instance. */
export const tiaDataAttrs = (component: string, tiaId?: string) => ({
  'data-tia-component': component,
  ...(tiaId ? { 'data-tia-id': tiaId } : {}),
});
