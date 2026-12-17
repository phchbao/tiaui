import type { ReactNode } from 'react';
import { AimOutlined } from '@ant-design/icons';
import { Button, ConfigProvider, Layout, theme } from 'antd';
import { ConfiguredProviders, sampleScreens, screenThemeFromConfig } from '@tiaui/screens';
import { TiaScreenScope } from '@tiaui/ui';
import { AppHeader } from './AppHeader';
import { docOf } from './docs/catalog';
import { ComponentPage } from './docs/ComponentPage';
import { demos } from './docs/demos';
import { OverviewPage } from './docs/OverviewPage';
import { ScreenPage } from './docs/ScreenPage';
import { useUiText } from './i18n';
import { LanguageScreen } from './language/LanguageScreen';
import { NavSidebar } from './NavSidebar';
import { CustomizePanel } from './panel/CustomizePanel';
import { PickArea } from './preview/PickArea';
import { usePlayground } from './usePlayground';
import type { PlaygroundProps } from './usePlayground';

interface WrapperProps extends PlaygroundProps {
  children: ReactNode;
}

interface ComponentMainProps extends PlaygroundProps {
  docKey: string;
}

interface ScreenMainProps extends PlaygroundProps {
  screenId: string;
}

/** Live parts render inside the configured providers and the pick area. */
function Live({ pg, children }: WrapperProps) {
  return (
    <PickArea picking={pg.picking} selectedId={pg.selected?.tiaId} onSelect={pg.select}>
      <ConfiguredProviders config={pg.config} lang={pg.lang}>
        {children}
      </ConfiguredProviders>
    </PickArea>
  );
}

function ComponentMain({ pg, docKey }: ComponentMainProps) {
  const doc = docOf(docKey);
  const Demo = demos[docKey];
  if (!doc || !Demo) return null;
  const demo = (
    <Live pg={pg}>
      <Demo />
    </Live>
  );
  return (
    <ComponentPage doc={doc} demo={demo} onOpenScreen={(id) => pg.open({ kind: 'screen', id })} />
  );
}

function ScreenMain({ pg, screenId }: ScreenMainProps) {
  const screen = sampleScreens.find((s) => s.id === screenId);
  if (!screen) return null;
  const { Component } = screen;
  const body = (
    <Live pg={pg}>
      <TiaScreenScope screenId={screen.id} theme={screenThemeFromConfig(pg.config, screen.id)}>
        <Component />
      </TiaScreenScope>
    </Live>
  );
  return (
    <ScreenPage
      screenId={screen.id}
      screen={body}
      onOpenComponent={(key) => pg.open({ kind: 'component', key })}
    />
  );
}

/** The page body for the open page. */
function Main({ pg }: PlaygroundProps) {
  const { page } = pg;
  if (page.kind === 'component') return <ComponentMain pg={pg} docKey={page.key} />;
  if (page.kind === 'screen') return <ScreenMain pg={pg} screenId={page.id} />;
  return <OverviewPage />;
}

function PickButton({ pg }: PlaygroundProps) {
  const t = useUiText();
  return (
    <Button
      block
      type={pg.picking ? 'primary' : 'default'}
      icon={<AimOutlined />}
      disabled={pg.page.kind === 'overview'}
      onClick={() => pg.setPicking(!pg.picking)}
    >
      {pg.picking ? t('pick.active') : t('pick.button')}
    </Button>
  );
}

/** Pick button and the customization tabs. */
function CustomizeAside({ pg }: PlaygroundProps) {
  const t = useUiText();
  return (
    <aside className="pg-panel" aria-label={t('panel.aria')}>
      <PickButton pg={pg} />
      <CustomizePanel
        config={pg.config}
        catalog={pg.catalog}
        update={pg.update}
        page={pg.page}
        selected={pg.selected}
        tab={pg.tab}
        onTabChange={pg.setTab}
      />
    </aside>
  );
}

/** Antd locale, and the open page as a solid primary item so it stands out from the gray sidebar. */
function PlaygroundTheme({ pg, children }: WrapperProps) {
  const { token } = theme.useToken();
  const Menu = {
    itemSelectedBg: token.colorPrimary,
    itemSelectedColor: token.colorTextLightSolid,
    itemHoverBg: token.colorFillSecondary,
    groupTitleColor: token.colorTextSecondary,
  };
  return (
    <ConfigProvider locale={pg.antdLocale} theme={{ components: { Menu } }}>
      {children}
    </ConfigProvider>
  );
}

/** Sidebar, open page and customization panel. */
function PreviewMode({ pg }: PlaygroundProps) {
  return (
    <div className="pg-main">
      <NavSidebar pg={pg} />
      <main className="pg-content">
        <Main pg={pg} />
      </main>
      <CustomizeAside pg={pg} />
    </div>
  );
}

/** Playground: component catalog and example screens, customization panel, Languages, export. */
export function App() {
  const pg = usePlayground();
  const language = (
    <Layout.Content className="pg-language">
      <LanguageScreen config={pg.config} update={pg.update} onJump={pg.jump} />
    </Layout.Content>
  );
  return (
    <PlaygroundTheme pg={pg}>
      <Layout className="pg">
        <AppHeader pg={pg} />
        {pg.mode === 'preview' ? <PreviewMode pg={pg} /> : language}
      </Layout>
    </PlaygroundTheme>
  );
}
