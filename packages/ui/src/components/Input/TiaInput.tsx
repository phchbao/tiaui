import { Input } from 'antd';
import type { InputProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';

export interface TiaInputProps
  extends TiaInstanceProps, Omit<InputProps, 'value' | 'defaultValue' | 'size' | 'variant'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: TiaSize;
  variant?: 'outlined' | 'filled' | 'borderless';
  /** Masks the text (password field). */
  secret?: boolean;
}

/** Single-line text input. */
export function TiaInput(input: TiaInputProps) {
  const props = useTiaOverrides('Input', input);
  const { tiaId, value, defaultValue = '', onValueChange, onChange, ...fieldProps } = props;
  const { secret, size = 'middle', ...rest } = fieldProps;
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const Field = secret ? Input.Password : Input;
  return (
    <Field
      size={size}
      value={current}
      onChange={(e) => {
        onChange?.(e);
        setCurrent(e.target.value);
      }}
      {...tiaDataAttrs('Input', tiaId)}
      {...rest}
    />
  );
}

export const tiaInputAllowlist: TiaAllowlist = {
  component: 'Input',
  tokens: {
    activeBorderColor: { control: 'color' },
    paddingInline: { control: 'number', min: 4, max: 24 },
  },
  props: {
    size: sizeControl,
    variant: { control: 'enum', options: ['outlined', 'filled', 'borderless'] },
    allowClear: { control: 'boolean' },
    placeholder: { control: 'key' },
  },
};
