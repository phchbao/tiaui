import { Empty, Tabs, Typography } from 'antd';
import type { Catalog, TiaConfig } from '@tiaui/config';
import type { ConfigUpdate } from '../configEdits';
import { useUiText } from '../i18n';
import type { UiText } from '../i18n';
import { docOf } from '../docs/catalog';
import { InstanceEditor } from './InstanceEditor';
import type { SelectedInstance } from './InstanceEditor';
import { LayerEditor } from './LayerEditor';

export type PanelTab = 'global' | 'layer' | 'selected';

/** What the main area shows: the panel's middle tab depends on it. */
export type Page =
  { kind: 'overview' } | { kind: 'component'; key: string } | { kind: 'screen'; id: string };

export interface CustomizePanelProps {
  config: TiaConfig;
  catalog: Catalog;
  update: ConfigUpdate;
  page: Page;
  selected: SelectedInstance | null;
  tab: PanelTab;
  onTabChange: (tab: PanelTab) => void;
}

type SharedProps = Pick<CustomizePanelProps, 'config' | 'catalog' | 'update'>;

function componentTab(key: string, shared: SharedProps, t: UiText) {
  const name = docOf(key)?.name ?? key;
  return {
    key: 'layer',
    label: t('panel.tab.component'),
    children: (
      <>
        <Typography.Paragraph type="secondary">
          {t('panel.componentScope', { name })}
        </Typography.Paragraph>
        <LayerEditor key={key} basePath={['global']} component={key} {...shared} />
      </>
    ),
  };
}

function screenTab(id: string, shared: SharedProps, t: UiText) {
  return {
    key: 'layer',
    label: t('panel.tab.screen'),
    children: (
      <>
        <Typography.Paragraph type="secondary">
          {t('panel.screenScope', { name: t(`screen.name.${id}`) })}
        </Typography.Paragraph>
        <LayerEditor key={id} basePath={['screens', id]} {...shared} />
      </>
    ),
  };
}

function layerTab(page: Page, shared: SharedProps, t: UiText) {
  if (page.kind === 'component') return componentTab(page.key, shared, t);
  if (page.kind === 'screen') return screenTab(page.id, shared, t);
  return undefined;
}

function pickedTab(selected: SelectedInstance | null, shared: SharedProps, t: UiText) {
  return {
    key: 'selected',
    label: t('panel.tab.picked'),
    children: selected ? (
      <InstanceEditor selected={selected} {...shared} />
    ) : (
      <Empty description={t('panel.pickHint')} />
    ),
  };
}

/** Whole app / this component or screen / one picked element, generated from the allowlists. */
export function CustomizePanel(props: CustomizePanelProps) {
  const { config, catalog, update, page, selected, tab, onTabChange } = props;
  const t = useUiText();
  const shared = { config, catalog, update };
  const middle = layerTab(page, shared, t);
  const items = [
    {
      key: 'global',
      label: t('panel.tab.global'),
      children: <LayerEditor basePath={['global']} {...shared} />,
    },
    ...(middle ? [middle] : []),
    pickedTab(selected, shared, t),
  ];
  const activeKey = items.some((item) => item.key === tab) ? tab : 'global';
  return (
    <Tabs activeKey={activeKey} onChange={(key) => onTabChange(key as PanelTab)} items={items} />
  );
}
