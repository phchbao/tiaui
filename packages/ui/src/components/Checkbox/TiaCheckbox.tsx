import { Checkbox } from 'antd';
import type { CheckboxProps } from 'antd';
import type { ReactNode } from 'react';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaCheckboxProps
  extends TiaInstanceProps, Omit<CheckboxProps, 'checked' | 'defaultChecked' | 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Text next to the box; wins over `children`. */
  label?: ReactNode;
}

/** Single on/off choice with a label. */
export function TiaCheckbox(input: TiaCheckboxProps) {
  const {
    tiaId,
    checked,
    defaultChecked = false,
    onCheckedChange,
    label,
    children,
    ...rest
  } = useTiaOverrides('Checkbox', input);
  const [current, setCurrent] = useControllable(checked, defaultChecked, onCheckedChange);
  return (
    <Checkbox
      checked={current}
      onChange={(e) => setCurrent(e.target.checked)}
      {...tiaDataAttrs('Checkbox', tiaId)}
      {...rest}
    >
      {label ?? children}
    </Checkbox>
  );
}

export const tiaCheckboxAllowlist: TiaAllowlist = {
  component: 'Checkbox',
  tokens: { borderRadiusSM: { control: 'number', min: 0, max: 8 } },
  props: { label: { control: 'key' } },
};
