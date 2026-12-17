import { useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Breadcrumb, Button, Layout, Menu } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';
import './TiaAppShell.css';

export interface TiaMenuItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
}

type ShellPart = 'sider' | 'header' | 'content';

export interface TiaAppShellProps
  extends TiaInstanceProps, Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  brand?: ReactNode;
  menuItems: TiaMenuItem[];
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectedKeyChange?: (key: string) => void;
  breadcrumb?: ReactNode[];
  headerExtra?: ReactNode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  siderTheme?: 'light' | 'dark';
  classNames?: Partial<Record<ShellPart, string>>;
  styles?: Partial<Record<ShellPart, CSSProperties>>;
}

function CollapseButton({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const text = useTiaText();
  return (
    <Button
      type="text"
      aria-label={text(collapsed ? 'tia.shell.expand' : 'tia.shell.collapse')}
      icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      onClick={onToggle}
    />
  );
}

interface ShellPartProps extends TiaAppShellProps {
  collapsed: boolean;
}

interface ShellHeaderProps extends ShellPartProps {
  onToggle: () => void;
}

/** Props the shell consumes itself; everything else goes to the root layout element. */
const shellOwnProps = [
  'tiaId',
  'brand',
  'menuItems',
  'selectedKey',
  'defaultSelectedKey',
  'onSelectedKeyChange',
  'breadcrumb',
  'headerExtra',
  'collapsed',
  'defaultCollapsed',
  'onCollapsedChange',
  'siderTheme',
  'classNames',
  'styles',
  'className',
  'children',
] as const satisfies readonly (keyof TiaAppShellProps)[];

function layoutAttrsFrom(props: TiaAppShellProps): HTMLAttributes<HTMLDivElement> {
  const attrs: Partial<TiaAppShellProps> = { ...props };
  for (const name of shellOwnProps) delete attrs[name];
  return attrs;
}

const shellPartClass = (part: ShellPart, classNames?: Partial<Record<ShellPart, string>>) =>
  [`tia-shell__${part}`, classNames?.[part]].filter(Boolean).join(' ');

function ShellMenu(props: TiaAppShellProps) {
  const { menuItems, selectedKey, defaultSelectedKey, onSelectedKeyChange, siderTheme } = props;
  const [fallbackKey] = useState(defaultSelectedKey ?? menuItems[0]?.key ?? '');
  const [current, setCurrent] = useControllable(selectedKey, fallbackKey, onSelectedKeyChange);
  return (
    <Menu
      theme={siderTheme}
      mode="inline"
      items={menuItems.map(({ key, label, icon }) => ({ key, label, icon }))}
      selectedKeys={[current]}
      onClick={(e) => setCurrent(e.key)}
    />
  );
}

function ShellSider(props: ShellPartProps) {
  const { brand, siderTheme = 'light', collapsed, classNames, styles } = props;
  return (
    <Layout.Sider
      theme={siderTheme}
      collapsed={collapsed}
      trigger={null}
      className={classNames?.sider}
      style={styles?.sider}
    >
      {brand && <div className="tia-shell__brand">{brand}</div>}
      <ShellMenu {...props} siderTheme={siderTheme} />
    </Layout.Sider>
  );
}

function ShellHeader(props: ShellHeaderProps) {
  const { breadcrumb, headerExtra, collapsed, onToggle, classNames, styles } = props;
  return (
    <Layout.Header className={shellPartClass('header', classNames)} style={styles?.header}>
      <CollapseButton collapsed={collapsed} onToggle={onToggle} />
      {breadcrumb && <Breadcrumb items={breadcrumb.map((title) => ({ title }))} />}
      <div className="tia-shell__extra">{headerExtra}</div>
    </Layout.Header>
  );
}

/** Application frame: collapsible sider menu, header with breadcrumb, and content area. */
export function TiaAppShell(input: TiaAppShellProps) {
  const props = useTiaOverrides('AppShell', input);
  const { collapsed, defaultCollapsed = false, onCollapsedChange, classNames, styles } = props;
  const [folded, setFolded] = useControllable(collapsed, defaultCollapsed, onCollapsedChange);
  return (
    <Layout
      className={['tia-shell', props.className].filter(Boolean).join(' ')}
      {...tiaDataAttrs('AppShell', props.tiaId)}
      {...layoutAttrsFrom(props)}
    >
      <ShellSider {...props} collapsed={folded} />
      <Layout>
        <ShellHeader {...props} collapsed={folded} onToggle={() => setFolded(!folded)} />
        <Layout.Content className={shellPartClass('content', classNames)} style={styles?.content}>
          {props.children}
        </Layout.Content>
      </Layout>
    </Layout>
  );
}

export const tiaAppShellAllowlist: TiaAllowlist = {
  component: 'AppShell',
  themeKey: 'Layout',
  tokens: {
    siderBg: { control: 'color' },
    headerBg: { control: 'color' },
    headerHeight: { control: 'number', min: 40, max: 80 },
  },
  props: { siderTheme: { control: 'enum', options: ['light', 'dark'] } },
};
