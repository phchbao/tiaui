import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import type { ThemeConfig } from 'antd';
import { globalTheme, resolveCatalog, resolveInstanceProps, screenTheme } from '@tiaui/config';
import type { AllowlistMap, Catalog, ThemeFragment, TiaConfig } from '@tiaui/config';
import { TiaProvider, tiaAllowlists, tiaBuiltinMessages } from '@tiaui/ui';
import type { TiaOverrideResolver, TiaTranslate } from '@tiaui/ui';
import { createI18n, translateFromI18n } from './i18n';
import { screenMessages } from './messages';
import { SampleApp } from './SampleApp';
import type { SampleAppProps } from './SampleApp';

const allowlists: AllowlistMap = tiaAllowlists;

/** Base catalog before the config's changes: built-in `tia.*` texts plus the screens' texts. */
export const baseMessages = { ...tiaBuiltinMessages, ...screenMessages };

export const catalogFromConfig = (config: TiaConfig): Catalog =>
  resolveCatalog(baseMessages, config);

// A config theme holds only allowlisted antd token names, so it is a valid (partial) ThemeConfig.
const themeConfigFromFragment = (fragment: ThemeFragment) => fragment as ThemeConfig;

/** Layers 1–3 for one instance; props edited with a key picker are translated here. */
export function overrideResolverFromConfig(
  config: TiaConfig,
  t: TiaTranslate,
): TiaOverrideResolver {
  return ({ tiaId, component, screenId }) => {
    const props = resolveInstanceProps(config, { tiaId: tiaId ?? '', component, screenId });
    const controls = allowlists[component]?.props ?? {};
    return Object.fromEntries(
      Object.entries(props).map(([name, value]) => [
        name,
        controls[name]?.control === 'key' && typeof value === 'string' ? t(value) : value,
      ]),
    );
  };
}

export interface ConfiguredProvidersProps {
  config: TiaConfig;
  lang: string;
  /** Texts to use instead of the config's catalog (e.g. a project's `locales/*.json`). */
  catalog?: Catalog;
  children: ReactNode;
}

/** i18next + `TiaProvider` set up from a `tiaui.config.json`: catalog, language, theme, overrides. */
export function ConfiguredProviders({
  config,
  lang,
  catalog: texts,
  children,
}: ConfiguredProvidersProps) {
  const catalog = useMemo(() => texts ?? catalogFromConfig(config), [texts, config]);
  const i18n = useMemo(() => createI18n(catalog, lang), [catalog, lang]);
  const t = useMemo(() => translateFromI18n(i18n), [i18n]);
  const resolveOverrides = useMemo(() => overrideResolverFromConfig(config, t), [config, t]);
  const theme = useMemo(() => themeConfigFromFragment(globalTheme(config, allowlists)), [config]);
  return (
    <I18nextProvider i18n={i18n}>
      <TiaProvider lang={lang} t={t} theme={theme} resolveOverrides={resolveOverrides}>
        {children}
      </TiaProvider>
    </I18nextProvider>
  );
}

/** Layer-2 theme of one screen, as an antd theme. */
export const screenThemeFromConfig = (config: TiaConfig, screenId: string): ThemeConfig =>
  themeConfigFromFragment(screenTheme(config, screenId, allowlists));

export interface ConfiguredAppProps
  extends Omit<SampleAppProps, 'screenTheme'>, Omit<ConfiguredProvidersProps, 'children'> {}

/** The sample app (shell + six screens) rendered with a `tiaui.config.json`. */
export function ConfiguredApp({ config, lang, catalog, ...appProps }: ConfiguredAppProps) {
  return (
    <ConfiguredProviders config={config} lang={lang} catalog={catalog}>
      <SampleApp {...appProps} screenTheme={(id) => screenThemeFromConfig(config, id)} />
    </ConfiguredProviders>
  );
}
