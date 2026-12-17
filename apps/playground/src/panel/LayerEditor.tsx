import { useState } from 'react';
import { Divider, Select, Typography } from 'antd';
import { theme } from 'antd';
import { getAt, setAt } from '@tiaui/config';
import type { Catalog, Control, TiaConfig, TokenValue } from '@tiaui/config';
import { tiaAllowlists, tiaGlobalAllowlist } from '@tiaui/ui';
import { withNewKey } from '../configEdits';
import type { ConfigUpdate } from '../configEdits';
import { componentDocs } from '../docs/catalog';
import { useUiText } from '../i18n';
import { ControlField } from './ControlField';

const DEFAULT_TOKENS: Record<string, unknown> = { ...theme.getDesignToken() };

export interface LayerEditorProps {
  /** `['global']` or `['screens', screenId]`. */
  basePath: readonly string[];
  config: TiaConfig;
  catalog: Catalog;
  update: ConfigUpdate;
  /** Edit only this component's settings (no theme tokens, no component chooser). */
  component?: string;
}

function inheritedToken(
  config: TiaConfig,
  basePath: readonly string[],
  name: string,
): TokenValue | undefined {
  const fromGlobal = basePath[0] === 'screens' ? config.global?.tokens?.[name] : undefined;
  const fallback = DEFAULT_TOKENS[name];
  return (
    fromGlobal ??
    (typeof fallback === 'string' || typeof fallback === 'number' ? fallback : undefined)
  );
}

interface FieldsProps extends Omit<LayerEditorProps, 'component'> {
  path: readonly string[];
  controls: Record<string, Control>;
  withDefaults?: boolean;
}

interface ComponentFieldsProps extends Omit<LayerEditorProps, 'component'> {
  component: string;
}

interface ComponentChooserProps {
  chosen: string | undefined;
  onChoose: (component: string) => void;
}

interface ThemeSectionProps extends Omit<LayerEditorProps, 'component'>, ComponentChooserProps {}

function Fields({ path, controls, withDefaults, config, basePath, catalog, update }: FieldsProps) {
  return Object.entries(controls).map(([name, control]) => {
    const fieldPath = [...path, name];
    return (
      <ControlField
        key={fieldPath.join('/')}
        name={name}
        control={control}
        value={getAt(config, fieldPath) as TokenValue | undefined}
        inherited={withDefaults ? inheritedToken(config, basePath, name) : undefined}
        catalog={catalog}
        onChange={(next) => update((c) => setAt(c, fieldPath, next))}
        onCreateKey={(key, values) => update((c) => withNewKey(c, key, values))}
      />
    );
  });
}

function ComponentChooser({ chosen, onChoose }: ComponentChooserProps) {
  const t = useUiText();
  return (
    <>
      <Typography.Title level={5}>{t('panel.oneKind')}</Typography.Title>
      <Select
        aria-label={t('panel.component')}
        placeholder={t('panel.chooseComponent')}
        options={componentDocs.map((d) => ({ value: d.key, label: d.name }))}
        value={chosen}
        onChange={onChoose}
        style={{ width: '100%', marginBottom: 12 }}
      />
    </>
  );
}

function ThemeSection({ chosen, onChoose, ...layer }: ThemeSectionProps) {
  const t = useUiText();
  return (
    <>
      <Typography.Title level={5}>{t('panel.colorsAndSizes')}</Typography.Title>
      <Fields
        {...layer}
        path={[...layer.basePath, 'tokens']}
        controls={tiaGlobalAllowlist.tokens}
        withDefaults
      />
      <Divider />
      <ComponentChooser chosen={chosen} onChoose={onChoose} />
    </>
  );
}

function ComponentFields({ component, ...layer }: ComponentFieldsProps) {
  const t = useUiText();
  const allowlist = tiaAllowlists[component];
  if (!allowlist) return null;
  const componentPath = [...layer.basePath, 'components', component];
  return (
    <>
      <Fields {...layer} path={[...componentPath, 'tokens']} controls={allowlist.tokens} />
      <Fields {...layer} path={[...componentPath, 'props']} controls={allowlist.props} />
      {Object.keys({ ...allowlist.tokens, ...allowlist.props }).length === 0 && (
        <Typography.Text type="secondary">{t('panel.noOwnSettings')}</Typography.Text>
      )}
    </>
  );
}

/** Controls for one layer: theme tokens and/or the tokens and props of one component. */
export function LayerEditor({ component: fixed, ...layer }: LayerEditorProps) {
  const [chosen, setChosen] = useState<string>();
  const component = fixed ?? chosen;
  return (
    <div>
      {!fixed && <ThemeSection {...layer} chosen={chosen} onChoose={setChosen} />}
      {component && <ComponentFields {...layer} component={component} />}
    </div>
  );
}
