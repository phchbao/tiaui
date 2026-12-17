import { Spin } from 'antd';
import type { SpinProps } from 'antd';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaSpinProps extends TiaInstanceProps, Omit<SpinProps, 'tip'> {}

/** Loading indicator; wraps `children` when given. Announced as `tia.spin.loading`. */
export function TiaSpin(input: TiaSpinProps) {
  const text = useTiaText();
  const { tiaId, spinning = true, description, children, ...rest } = useTiaOverrides('Spin', input);
  const label = text('tia.spin.loading');
  return (
    <Spin
      spinning={spinning}
      description={children ? (description ?? label) : description}
      aria-busy={spinning}
      aria-label={label}
      {...tiaDataAttrs('Spin', tiaId)}
      {...rest}
    >
      {children}
    </Spin>
  );
}

export const tiaSpinAllowlist: TiaAllowlist = {
  component: 'Spin',
  tokens: { dotSize: { control: 'number', min: 12, max: 48 } },
  props: { size: { control: 'enum', options: ['small', 'default', 'large'] } },
  builtinKeys: ['tia.spin.loading'],
};
