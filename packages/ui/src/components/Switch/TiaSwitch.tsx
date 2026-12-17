import { Switch } from 'antd';
import type { SwitchProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaSwitchProps
  extends
    TiaInstanceProps,
    Omit<
      SwitchProps,
      'checked' | 'defaultChecked' | 'value' | 'defaultValue' | 'onChange' | 'size'
    > {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: 'small' | 'default';
}

/** Immediate on/off toggle. Give it an accessible name with `aria-label` or a visible label. */
export function TiaSwitch(input: TiaSwitchProps) {
  const {
    tiaId,
    checked,
    defaultChecked = false,
    onCheckedChange,
    size = 'default',
    ...rest
  } = useTiaOverrides('Switch', input);
  const [current, setCurrent] = useControllable(checked, defaultChecked, onCheckedChange);
  return (
    <Switch
      checked={current}
      onChange={setCurrent}
      size={size}
      {...tiaDataAttrs('Switch', tiaId)}
      {...rest}
    />
  );
}

export const tiaSwitchAllowlist: TiaAllowlist = {
  component: 'Switch',
  tokens: { handleBg: { control: 'color' } },
  props: { size: { control: 'enum', options: ['small', 'default'] } },
};
