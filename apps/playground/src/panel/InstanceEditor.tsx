import { Typography } from 'antd';
import { setInstanceProp } from '@tiaui/config';
import type { Catalog, TiaConfig } from '@tiaui/config';
import { tiaAllowlists } from '@tiaui/ui';
import { withNewKey } from '../configEdits';
import type { ConfigUpdate } from '../configEdits';
import { docOf } from '../docs/catalog';
import { useUiText } from '../i18n';
import { ControlField } from './ControlField';

export interface SelectedInstance {
  tiaId: string;
  component: string;
}

export interface InstanceEditorProps {
  selected: SelectedInstance;
  config: TiaConfig;
  catalog: Catalog;
  update: ConfigUpdate;
}

function InstanceFields({ selected, config, catalog, update }: InstanceEditorProps) {
  const { tiaId, component } = selected;
  const own = config.instances?.[tiaId]?.props ?? {};
  return Object.entries(tiaAllowlists[component]?.props ?? {}).map(([prop, control]) => (
    <ControlField
      key={prop}
      name={prop}
      control={control}
      value={own[prop]}
      catalog={catalog}
      onChange={(next) => update((c) => setInstanceProp(c, { tiaId, component, prop }, next))}
      onCreateKey={(key, values) => update((c) => withNewKey(c, key, values))}
    />
  ));
}

/** Allowlisted props of one selected instance (layer 3). */
export function InstanceEditor(props: InstanceEditorProps) {
  const t = useUiText();
  const { tiaId, component } = props.selected;
  const allowed = tiaAllowlists[component]?.props ?? {};
  return (
    <div>
      <Typography.Title level={5}>
        {docOf(component)?.name ?? component} <Typography.Text code>{tiaId}</Typography.Text>
      </Typography.Title>
      <Typography.Paragraph type="secondary">{t('panel.instanceScope')}</Typography.Paragraph>
      {Object.keys(allowed).length === 0 && (
        <Typography.Paragraph type="secondary">
          {t('panel.noInstanceSettings')}
        </Typography.Paragraph>
      )}
      <InstanceFields {...props} />
    </div>
  );
}
