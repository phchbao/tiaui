import type { Locale } from 'antd/es/locale';
import enUS from 'antd/locale/en_US.js';
import dayjs from 'dayjs';

type LocaleModule = Locale | { default: Locale };

type Loader = () => Promise<{ antd: { default: LocaleModule }; dayjsCode: string }>;

/**
 * antd's `locale/*.js` files are CommonJS. Bundlers hand over the locale itself; Node's ESM loader
 * hands over `module.exports`, which wraps it as `{ default: locale }`.
 */
export const localeFromModule = (value: LocaleModule): Locale =>
  'default' in value ? value.default : value;

const withDayjs = (
  antd: Promise<{ default: LocaleModule }>,
  code: string,
  load?: () => Promise<unknown>,
) => Promise.all([antd, load?.()]).then(([a]) => ({ antd: a, dayjsCode: code }));

/** Literal imports so bundlers can split each locale into its own chunk. */
const LOADERS: Record<string, Loader> = {
  // English is the provider's starting locale, so it is already loaded.
  en: () => withDayjs(Promise.resolve({ default: enUS }), 'en'),
  vi: () => withDayjs(import('antd/locale/vi_VN.js'), 'vi', () => import('dayjs/locale/vi.js')),
  ko: () => withDayjs(import('antd/locale/ko_KR.js'), 'ko', () => import('dayjs/locale/ko.js')),
  ja: () => withDayjs(import('antd/locale/ja_JP.js'), 'ja', () => import('dayjs/locale/ja.js')),
  zh: () =>
    withDayjs(import('antd/locale/zh_CN.js'), 'zh-cn', () => import('dayjs/locale/zh-cn.js')),
  th: () => withDayjs(import('antd/locale/th_TH.js'), 'th', () => import('dayjs/locale/th.js')),
  id: () => withDayjs(import('antd/locale/id_ID.js'), 'id', () => import('dayjs/locale/id.js')),
  fr: () => withDayjs(import('antd/locale/fr_FR.js'), 'fr', () => import('dayjs/locale/fr.js')),
  de: () => withDayjs(import('antd/locale/de_DE.js'), 'de', () => import('dayjs/locale/de.js')),
  es: () => withDayjs(import('antd/locale/es_ES.js'), 'es', () => import('dayjs/locale/es.js')),
};

export const tiaLocaleLanguages = Object.keys(LOADERS);

/**
 * Loads Ant Design and dayjs locale data for `lang` and activates the dayjs locale.
 * Called at render time by `TiaProvider`, never at import time.
 */
export async function loadLocale(lang: string): Promise<Locale> {
  const loader = LOADERS[lang] ?? LOADERS.en;
  if (!loader) throw new Error('missing English locale loader');
  const { antd, dayjsCode } = await loader();
  dayjs.locale(dayjsCode);
  return localeFromModule(antd.default);
}
