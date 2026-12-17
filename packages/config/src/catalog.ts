import {
  BUILTIN_KEY_PREFIX,
  DEFAULT_LANGUAGES,
  KEY_PATTERN,
  MAX_LANGUAGES,
  REQUIRED_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from './constants';
import type { Catalog, LanguageCode, MessageValues, TiaConfig } from './types';

export type Params = Record<string, string | number>;

export const isBuiltinKey = (key: string): boolean => key.startsWith(BUILTIN_KEY_PREFIX);

/** Merges a base catalog (built-in + app defaults) with the config's changes. */
export function resolveCatalog(base: Record<string, MessageValues>, config: TiaConfig): Catalog {
  const removed = new Set(config.removedKeys ?? []);
  const messages: Record<string, MessageValues> = {};
  for (const [key, values] of Object.entries(base)) {
    if (!removed.has(key)) messages[key] = { ...values };
  }
  for (const [key, values] of Object.entries(config.messages ?? {})) {
    messages[key] = { ...(messages[key] ?? {}), ...values };
  }
  return { languages: [...(config.languages ?? DEFAULT_LANGUAGES)], messages };
}

/** Replaces `{name}` placeholders; unknown placeholders are kept as-is. */
export function interpolate(text: string, params?: Params): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    params[name] === undefined ? match : String(params[name]),
  );
}

/** Text in `lang`, falling back to English, then to the key itself. */
export function translate(
  catalog: Catalog,
  lang: LanguageCode,
  key: string,
  params?: Params,
): string {
  const values = catalog.messages[key];
  const text = values?.[lang] || values?.[REQUIRED_LANGUAGE] || key;
  return interpolate(text, params);
}

/** Why `lang` cannot be added, or `undefined` when it can. */
export function cannotAddLanguage(
  languages: readonly LanguageCode[],
  lang: LanguageCode,
): string | undefined {
  if (languages.length >= MAX_LANGUAGES) return `At most ${MAX_LANGUAGES} languages`;
  if (languages.includes(lang)) return 'Language already added';
  if (!SUPPORTED_LANGUAGES[lang]) return 'Language not supported';
  return undefined;
}

export const canRemoveLanguage = (
  languages: readonly LanguageCode[],
  lang: LanguageCode,
): boolean => lang !== REQUIRED_LANGUAGE && languages.length > 2 && languages.includes(lang);

/** Keys missing a value in at least one active language, with the missing languages. */
export function missingTranslations(catalog: Catalog): Record<string, LanguageCode[]> {
  const result: Record<string, LanguageCode[]> = {};
  for (const [key, values] of Object.entries(catalog.messages)) {
    const missing = catalog.languages.filter((lang) => !values[lang]?.trim());
    if (missing.length > 0) result[key] = missing;
  }
  return result;
}

/** Groups of keys that share the same English text (case and spacing ignored). */
export function duplicateMeanings(catalog: Catalog): string[][] {
  const byText = new Map<string, string[]>();
  for (const [key, values] of Object.entries(catalog.messages)) {
    const text = values[REQUIRED_LANGUAGE]?.trim().toLowerCase();
    if (text) byText.set(text, [...(byText.get(text) ?? []), key]);
  }
  return [...byText.values()].filter((keys) => keys.length > 1);
}

/** Problems with a new key, or an empty array when it can be saved. */
export function newKeyIssues(key: string, values: MessageValues, catalog: Catalog): string[] {
  const issues: string[] = [];
  if (!KEY_PATTERN.test(key)) issues.push('Key must look like group.type.meaning');
  if (isBuiltinKey(key)) issues.push('tia.* keys are reserved for built-in texts');
  if (catalog.messages[key]) issues.push('Key already exists');
  for (const lang of ['en', 'vi']) {
    if (!values[lang]?.trim()) issues.push(`A value for "${lang}" is required`);
  }
  return issues;
}
