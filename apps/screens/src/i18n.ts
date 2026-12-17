import i18next from 'i18next';
import type { i18n } from 'i18next';
import { initReactI18next } from 'react-i18next';
import type { Catalog } from '@tiaui/config';

/** i18next resources (`{ lang: { translation } }`) from a catalog; missing values fall back to `en`. */
export function resourcesFromCatalog(catalog: Catalog) {
  return Object.fromEntries(
    catalog.languages.map((lang) => [
      lang,
      {
        translation: Object.fromEntries(
          Object.entries(catalog.messages).map(([key, values]) => [
            key,
            values[lang] ?? values.en ?? key,
          ]),
        ),
      },
    ]),
  );
}

/**
 * A ready i18next instance for a catalog: flat dotted keys, `{name}` placeholders, no backend, no
 * Suspense. Call `i18n.addResourceBundle` (or create a new instance) when the catalog changes.
 */
export function createI18n(catalog: Catalog, lang: string): i18n {
  const instance = i18next.createInstance();
  void instance.use(initReactI18next).init({
    lng: lang,
    fallbackLng: 'en',
    resources: resourcesFromCatalog(catalog),
    keySeparator: false,
    nsSeparator: false,
    interpolation: { escapeValue: false, prefix: '{', suffix: '}' },
    initAsync: false,
  });
  return instance;
}

/** Adapts an i18next instance to the `t` that `TiaProvider` takes. */
export const translateFromI18n =
  (instance: i18n) =>
  (key: string, params?: Record<string, string | number>): string =>
    instance.t(key, params ?? {});

/** One flat `{ key: text }` file per language, without fallbacks (what translators edit). */
export function localeFilesFromCatalog(catalog: Catalog): Record<string, Record<string, string>> {
  const files: Record<string, Record<string, string>> = {};
  for (const lang of catalog.languages) {
    const file: Record<string, string> = {};
    for (const [key, values] of Object.entries(catalog.messages)) {
      if (values[lang]) file[key] = values[lang];
    }
    files[lang] = file;
  }
  return files;
}

/** The inverse of `localeFilesFromCatalog`: rebuilds a catalog from per-language files. */
export function catalogFromLocaleFiles(files: Record<string, Record<string, string>>): Catalog {
  const messages: Catalog['messages'] = {};
  for (const [lang, file] of Object.entries(files)) {
    for (const [key, text] of Object.entries(file))
      messages[key] = { ...messages[key], [lang]: text };
  }
  return { languages: Object.keys(files), messages };
}
