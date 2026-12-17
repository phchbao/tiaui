import { useMemo, useState } from 'react';
import type { Locale } from 'antd/es/locale';
import { App as AntApp } from 'antd';
import type { Place } from '@tiaui/config';
import { catalogFromConfig } from '@tiaui/screens';
import { loadLocale } from '@tiaui/ui';
import { uiI18n, useUiText } from './i18n';
import type { Page, PanelTab } from './panel/CustomizePanel';
import type { SelectedInstance } from './panel/InstanceEditor';
import { usePlaygroundConfig } from './usePlaygroundConfig';

export type Mode = 'preview' | 'language';

/** The demo language; switching it also switches the interface text and the antd locale. */
function useLanguageSwitch() {
  const [lang, setLang] = useState('en');
  const [antdLocale, setAntdLocale] = useState<Locale>();
  const switchLanguage = (code: string) => {
    setLang(code);
    void uiI18n.changeLanguage(code);
    void loadLocale(code).then(setAntdLocale);
  };
  return { lang, antdLocale, switchLanguage };
}

/** Open page, mode, panel tab and sidebar search. */
function useNavigation() {
  const [mode, setMode] = useState<Mode>('preview');
  const [page, setPage] = useState<Page>({ kind: 'overview' });
  const [tab, setTab] = useState<PanelTab>('global');
  const [navQuery, setNavQuery] = useState('');
  const open = (next: Page) => {
    setPage(next);
    setMode('preview');
    setTab(next.kind === 'overview' ? 'global' : 'layer');
  };
  return { mode, setMode, page, tab, setTab, open, navQuery, setNavQuery };
}

const pageOfPlace = (place: Place): Page =>
  place.screenId === 'app'
    ? { kind: 'component', key: 'AppShell' }
    : { kind: 'screen', id: place.screenId };

/** Navigation plus pick mode and the selected instance. */
function useViewState() {
  const nav = useNavigation();
  const [picking, setPicking] = useState(false);
  const [selected, setSelected] = useState<SelectedInstance | null>(null);
  const select = (instance: SelectedInstance) => {
    setSelected(instance);
    nav.setTab('selected');
    setPicking(false);
  };
  const jump = (place: Place) => {
    nav.open(pageOfPlace(place));
    select({ tiaId: place.tiaId, component: place.component });
  };
  return { ...nav, picking, setPicking, selected, setSelected, select, jump };
}

/** All playground state: saved config, demo language, open page, pick and selection. */
export function usePlayground() {
  const { message } = AntApp.useApp();
  const t = useUiText();
  const store = usePlaygroundConfig();
  const catalog = useMemo(() => catalogFromConfig(store.config), [store.config]);
  const language = useLanguageSwitch();
  const view = useViewState();
  const resetAll = () => {
    store.resetAll();
    view.setSelected(null);
    void message.success(t('header.resetDone'));
  };
  return { ...store, catalog, ...language, ...view, resetAll };
}

export type Playground = ReturnType<typeof usePlayground>;

/** Props of the parts that read and change the playground state. */
export interface PlaygroundProps {
  pg: Playground;
}
