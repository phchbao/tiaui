import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import { de } from './de';
import { en } from './en';
import type { UiMessages } from './en';
import { es } from './es';
import { fr } from './fr';
import { id } from './id';
import { ja } from './ja';
import { ko } from './ko';
import { th } from './th';
import { vi } from './vi';
import { zh } from './zh';

/** Interface texts per language; demo and screen texts live in the config catalog instead. */
export const uiMessages: Record<string, UiMessages> = { en, vi, ko, ja, zh, th, id, fr, de, es };

/**
 * The playground's own i18next instance. It is separate from the demos' instance (created per
 * config by `ConfiguredProviders`), so switching the interface never touches the demo catalog.
 */
export const uiI18n = i18next.createInstance();
void uiI18n.init({
  lng: 'en',
  fallbackLng: 'en',
  resources: Object.fromEntries(
    Object.entries(uiMessages).map(([lang, messages]) => [lang, { translation: messages }]),
  ),
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false, prefix: '{', suffix: '}' },
  react: { useSuspense: false },
  initAsync: false,
});

export type UiText = (key: string, values?: Record<string, string | number>) => string;

/** Interface text in the current playground language; re-renders when it changes. */
export function useUiText(): UiText {
  const { t } = useTranslation(undefined, { i18n: uiI18n });
  return (key, values) => t(key, values ?? {});
}
