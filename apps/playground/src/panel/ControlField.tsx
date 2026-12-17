import { UndoOutlined } from '@ant-design/icons';
import { Button, ColorPicker, InputNumber, Select, Switch, Typography } from 'antd';
import type { Catalog, Control, MessageValues, TokenValue } from '@tiaui/config';
import { useUiText } from '../i18n';
import type { UiText } from '../i18n';
import { controlLabel } from './controlLabels';
import { KeyPicker } from './KeyPicker';

export interface ControlFieldProps {
  name: string;
  control: Control;
  /** Value set at this layer; `undefined` means inherited. */
  value: TokenValue | undefined;
  /** Value in effect when this layer sets nothing (wider layer or default), when known. */
  inherited?: TokenValue;
  catalog: Catalog;
  onChange: (value: TokenValue | undefined) => void;
  onCreateKey: (key: string, values: MessageValues) => void;
}

const asString = (value: TokenValue | undefined) => (typeof value === 'string' ? value : undefined);
const asNumber = (value: TokenValue | undefined) => (typeof value === 'number' ? value : undefined);

interface InputProps extends ControlFieldProps {
  label: string;
}

interface NumberInputProps extends InputProps {
  control: Extract<Control, { control: 'number' }>;
}

interface EnumInputProps extends InputProps {
  control: Extract<Control, { control: 'enum' }>;
}

const byDefault = (t: UiText, shown: TokenValue | undefined) =>
  shown === undefined ? t('field.default') : t('field.defaultValue', { value: String(shown) });

function ColorInput({ label, value, inherited, onChange }: InputProps) {
  const t = useUiText();
  const shown = asString(value) ?? asString(inherited);
  return (
    <ColorPicker
      // Without a known default, show a plain "Default" button instead of a transparent swatch.
      {...(shown ? {} : { children: <Button>{t('field.default')}</Button> })}
      aria-label={label}
      showText={() => asString(value) ?? byDefault(t, asString(inherited))}
      value={shown ?? null}
      onChangeComplete={(color) => onChange(color.toHexString())}
    />
  );
}

function NumberInput({ label, control, value, inherited, onChange }: NumberInputProps) {
  const t = useUiText();
  return (
    <InputNumber
      aria-label={label}
      min={control.min}
      max={control.max}
      step={control.step}
      placeholder={byDefault(t, inherited)}
      value={asNumber(value) ?? null}
      onChange={(next) => onChange(next ?? undefined)}
      style={{ width: '100%' }}
    />
  );
}

function EnumInput({ label, control, value, onChange }: EnumInputProps) {
  const t = useUiText();
  return (
    <Select
      aria-label={label}
      allowClear
      placeholder={t('field.default')}
      options={control.options.map((option) => ({ value: option, label: option }))}
      value={asString(value)}
      onChange={(next: string | undefined) => onChange(next)}
      style={{ width: '100%' }}
    />
  );
}

function ControlInput(props: ControlFieldProps) {
  const { name, control, value, onChange } = props;
  const label = controlLabel(name, useUiText());
  switch (control.control) {
    case 'color':
      return <ColorInput {...props} label={label} />;
    case 'number':
      return <NumberInput {...props} control={control} label={label} />;
    case 'enum':
      return <EnumInput {...props} control={control} label={label} />;
    case 'boolean':
      return (
        <Switch aria-label={label} checked={value === true} onChange={(next) => onChange(next)} />
      );
    case 'key':
      return <KeyPicker {...props} label={label} value={asString(value)} />;
  }
}

function ResetButton({ name, value, onChange }: ControlFieldProps) {
  const t = useUiText();
  return (
    <Button
      type="text"
      size="small"
      icon={<UndoOutlined />}
      aria-label={t('field.reset', { name })}
      title={t('field.backToDefault')}
      disabled={value === undefined}
      onClick={() => onChange(undefined)}
    />
  );
}

/** One allowlisted setting: readable label (with its code name), generated control and reset. */
export function ControlField(props: ControlFieldProps) {
  const t = useUiText();
  return (
    <div className="pg-field">
      <div className="pg-field__name">
        <span>{controlLabel(props.name, t)}</span>
        <Typography.Text type="secondary" className="pg-field__code">
          {props.name}
        </Typography.Text>
      </div>
      <div className="pg-field__control">
        <ControlInput {...props} />
      </div>
      <ResetButton {...props} />
    </div>
  );
}
