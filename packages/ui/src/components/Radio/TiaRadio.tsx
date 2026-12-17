import { Radio } from 'antd';
import type { RadioGroupProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaOption } from '../Select/TiaSelect';
import type { TiaSize } from '../../types';

export interface TiaRadioProps
  extends
    TiaInstanceProps,
    Omit<
      RadioGroupProps,
      'value' | 'defaultValue' | 'onChange' | 'options' | 'size' | 'optionType'
    > {
  options: TiaOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** `default` shows round radios, `button` a segmented button row. */
  look?: 'default' | 'button';
  size?: TiaSize;
}

/** Pick exactly one of a few visible options. Arrow keys move between options. */
export function TiaRadio(input: TiaRadioProps) {
  const props = useTiaOverrides('Radio', input);
  const { tiaId, value, defaultValue = null, onValueChange, ...groupProps } = props;
  const { look = 'default', size = 'middle', ...rest } = groupProps;
  const [current, setCurrent] = useControllable<string | null>(value, defaultValue, (next) => {
    if (next !== null) onValueChange?.(next);
  });
  return (
    <Radio.Group
      value={current}
      onChange={(e) => setCurrent(String(e.target.value))}
      optionType={look}
      buttonStyle="solid"
      size={size}
      {...tiaDataAttrs('Radio', tiaId)}
      {...rest}
    />
  );
}

export const tiaRadioAllowlist: TiaAllowlist = {
  component: 'Radio',
  tokens: { buttonSolidCheckedBg: { control: 'color' } },
  props: { look: { control: 'enum', options: ['default', 'button'] }, size: sizeControl },
};
