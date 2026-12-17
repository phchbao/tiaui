import { createContext } from 'react';
import type { TiaParams } from '../i18n/builtinMessages';

/** Translate function supplied by the host app (i18next, react-intl, custom…). */
export type TiaTranslate = (key: string, params?: TiaParams) => string;

export interface TiaTextContextValue {
  lang: string;
  t?: TiaTranslate;
}

export const TiaTextContext = createContext<TiaTextContextValue>({ lang: 'en' });

/** Id of the sample/app screen the components are rendered in (layer 2). */
export const TiaScreenContext = createContext<string | undefined>(undefined);

export interface TiaOverrideTarget {
  tiaId?: string;
  component: string;
  screenId?: string;
}

/**
 * Returns props that customization adds for one component instance (layers 1–3 merged, catalog
 * keys already translated). Supplied by the host; when absent, components use their own props.
 */
export type TiaOverrideResolver = (target: TiaOverrideTarget) => Record<string, unknown>;

export const TiaOverridesContext = createContext<TiaOverrideResolver | undefined>(undefined);
