import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { App, ConfigProvider } from 'antd';
import type { ThemeConfig } from 'antd';
import type { Locale } from 'antd/es/locale';
import enUS from 'antd/locale/en_US.js';
import { loadLocale, localeFromModule } from '../locale/loadLocale';
import { TiaCssVars } from '../theme/cssVars';
import { TiaOverridesContext, TiaScreenContext, TiaTextContext } from './context';
import type { TiaOverrideResolver, TiaTranslate } from './context';

export interface TiaProviderProps {
  /** Active language code, e.g. `en`, `vi`. Drives built-in texts, dates and pagination. */
  lang?: string;
  /** Translate function from any i18n library. */
  t?: TiaTranslate;
  /** Global theme (layer 1). */
  theme?: ThemeConfig;
  /** Customization resolver for component instances (layers 1–3). */
  resolveOverrides?: TiaOverrideResolver;
  children: ReactNode;
}

/**
 * Loads Ant Design/dayjs locale data for `lang`. Starts with English so the provider tree keeps
 * the same shape (a locale that appears later would remount children and lose their state).
 */
function useAntdLocale(lang: string): Locale {
  const [locale, setLocale] = useState<Locale>(() => localeFromModule(enUS));
  useEffect(() => {
    let active = true;
    loadLocale(lang).then((loaded) => {
      if (active) setLocale(loaded);
    });
    return () => {
      active = false;
    };
  }, [lang]);
  return locale;
}

/** Root provider: language, translate function, theme and customization for every `Tia*` component. */
export function TiaProvider({
  lang = 'en',
  t,
  theme,
  resolveOverrides,
  children,
}: TiaProviderProps) {
  const locale = useAntdLocale(lang);
  const text = useMemo(() => ({ lang, t }), [lang, t]);
  return (
    <TiaTextContext.Provider value={text}>
      <TiaOverridesContext.Provider value={resolveOverrides}>
        <ConfigProvider theme={theme} locale={locale}>
          <App component={false}>
            <TiaCssVars>{children}</TiaCssVars>
          </App>
        </ConfigProvider>
      </TiaOverridesContext.Provider>
    </TiaTextContext.Provider>
  );
}

export interface TiaScreenScopeProps {
  /** Screen id used to resolve per-screen customization (layer 2). */
  screenId: string;
  /** Screen theme merged over the global theme. */
  theme?: ThemeConfig;
  children: ReactNode;
}

/** Applies one screen's theme and makes its id available to instance customization. */
export function TiaScreenScope({ screenId, theme, children }: TiaScreenScopeProps) {
  return (
    <TiaScreenContext.Provider value={screenId}>
      <ConfigProvider theme={theme}>
        <TiaCssVars>{children}</TiaCssVars>
      </ConfigProvider>
    </TiaScreenContext.Provider>
  );
}
