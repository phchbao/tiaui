import { Select } from 'antd';
import type { SelectProps } from 'antd';
import type { ReactNode } from 'react';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';
import './TiaSelect.css';

export interface TiaOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface TiaSelectProps
  extends
    TiaInstanceProps,
    Omit<
      SelectProps<string | string[]>,
      'value' | 'defaultValue' | 'onChange' | 'options' | 'size' | 'variant' | 'mode'
    > {
  options: TiaOption[];
  /** `single` (default) holds a string, `multiple` an array of strings. */
  mode?: 'single' | 'multiple';
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  onValueChange?: (value: string | string[] | null) => void;
  size?: TiaSize;
  variant?: 'outlined' | 'filled' | 'borderless';
}

/** Pick one or several options from a list. Placeholder defaults to `tia.select.placeholder`. */
export function TiaSelect(input: TiaSelectProps) {
  const text = useTiaText();
  const props = useTiaOverrides('Select', input);
  const { tiaId, value, defaultValue = null, onValueChange, ...selectProps } = props;
  const { mode = 'single', size = 'middle', placeholder, className, ...rest } = selectProps;
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  return (
    <Select<string | string[]>
      mode={mode === 'multiple' ? 'multiple' : undefined}
      size={size}
      value={current ?? undefined}
      onChange={(next) => setCurrent(next ?? null)}
      placeholder={placeholder ?? text('tia.select.placeholder')}
      className={['tia-select', className].filter(Boolean).join(' ')}
      {...tiaDataAttrs('Select', tiaId)}
      {...rest}
    />
  );
}

export const tiaSelectAllowlist: TiaAllowlist = {
  component: 'Select',
  tokens: { optionSelectedBg: { control: 'color' } },
  props: {
    size: sizeControl,
    variant: { control: 'enum', options: ['outlined', 'filled', 'borderless'] },
    allowClear: { control: 'boolean' },
    showSearch: { control: 'boolean' },
    placeholder: { control: 'key' },
  },
  builtinKeys: ['tia.select.placeholder'],
};
