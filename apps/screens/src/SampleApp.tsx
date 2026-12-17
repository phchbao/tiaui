import { useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { TiaAppShell, TiaScreenScope } from '@tiaui/ui';
import type { ThemeConfig } from 'antd';
import type { InstanceManifest } from '@tiaui/config';
import { sampleScreens } from './screens';

export interface SampleAppProps {
  /** Shown screen; uncontrolled (starts on the dashboard) when omitted. */
  screenId?: string;
  onScreenChange?: (screenId: string) => void;
  /** Layer 2 theme per screen id. */
  screenTheme?: (screenId: string) => ThemeConfig | undefined;
  headerExtra?: ReactNode;
}

function useCurrentScreen(screenId?: string, onScreenChange?: (screenId: string) => void) {
  const [inner, setInner] = useState('dashboard');
  const current = sampleScreens.find((s) => s.id === (screenId ?? inner)) ?? sampleScreens[0];
  const select = (id: string) => {
    setInner(id);
    onScreenChange?.(id);
  };
  return { current, select };
}

/** The six sample screens inside an app shell; used by the playground, the viewer and the template. */
export function SampleApp({ screenId, onScreenChange, screenTheme, headerExtra }: SampleAppProps) {
  const { t } = useTranslation();
  const { current, select } = useCurrentScreen(screenId, onScreenChange);
  if (!current) return null;
  const { Component } = current;
  return (
    <TiaAppShell
      tiaId="app.shell"
      brand={t('app.title.name')}
      menuItems={sampleScreens.map((s) => ({ key: s.id, label: t(s.titleKey), icon: s.icon }))}
      selectedKey={current.id}
      onSelectedKeyChange={select}
      breadcrumb={[t('app.title.name'), t(current.titleKey)]}
      headerExtra={headerExtra}
    >
      <TiaScreenScope screenId={current.id} theme={screenTheme?.(current.id)}>
        <Component />
      </TiaScreenScope>
    </TiaAppShell>
  );
}

/** AppShell is shared by every screen; it is reported under the `app` pseudo-screen. */
export const appInstances: readonly InstanceManifest[] = [
  {
    tiaId: 'app.shell',
    component: 'AppShell',
    textKeys: Object.fromEntries([
      ['brand', 'app.title.name'],
      ['languageSwitch', 'common.field.language'],
      ...sampleScreens.map((s) => [`menu.${s.id}`, s.titleKey]),
    ]),
  },
];
