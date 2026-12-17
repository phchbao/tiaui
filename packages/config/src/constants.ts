export const CURRENT_SCHEMA_VERSION = 1;

export const REQUIRED_LANGUAGE = 'en';
export const DEFAULT_LANGUAGES: readonly string[] = ['en', 'vi'];
export const MIN_LANGUAGES = 2;
export const MAX_LANGUAGES = 4;

/** Left-to-right languages that have Ant Design and dayjs locale data. */
export const SUPPORTED_LANGUAGES: Readonly<Record<string, string>> = {
  en: 'English',
  vi: 'Tiếng Việt',
  ko: '한국어',
  ja: '日本語',
  zh: '中文 (简体)',
  th: 'ไทย',
  id: 'Bahasa Indonesia',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
};

/** `<group>.<type>.<meaning>`: lower camelCase segments, at least three. */
export const KEY_PATTERN = /^[a-z][a-zA-Z0-9]*(\.[a-z][a-zA-Z0-9]*){2,}$/;

export const BUILTIN_KEY_PREFIX = 'tia.';
