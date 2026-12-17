import { InputNumber } from 'antd';
import type { InputNumberProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';
import './TiaNumber.css';

export interface TiaNumberProps
  extends
    TiaInstanceProps,
    Omit<InputNumberProps<number>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'variant'> {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  size?: TiaSize;
  variant?: 'outlined' | 'filled' | 'borderless';
}

/** Numeric input with optional min/max/step and formatting. */
export function TiaNumber(input: TiaNumberProps) {
  const {
    tiaId,
    value,
    defaultValue = null,
    onValueChange,
    size = 'middle',
    className,
    ...rest
  } = useTiaOverrides('Number', input);
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  return (
    <InputNumber<number>
      size={size}
      value={current}
      onChange={(next) => setCurrent(typeof next === 'number' ? next : null)}
      className={['tia-number', className].filter(Boolean).join(' ')}
      {...tiaDataAttrs('Number', tiaId)}
      {...rest}
    />
  );
}

export const tiaNumberAllowlist: TiaAllowlist = {
  component: 'Number',
  themeKey: 'InputNumber',
  tokens: { activeBorderColor: { control: 'color' } },
  props: {
    size: sizeControl,
    variant: { control: 'enum', options: ['outlined', 'filled', 'borderless'] },
    controls: { control: 'boolean' },
    placeholder: { control: 'key' },
  },
};
