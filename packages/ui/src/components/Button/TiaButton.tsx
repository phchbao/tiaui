import { Button } from 'antd';
import type { ButtonProps } from 'antd';
import type { ReactNode } from 'react';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { radiusControl, sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';

export type TiaButtonVariant = 'primary' | 'default' | 'dashed' | 'text' | 'link' | 'danger';

export interface TiaButtonProps
  extends TiaInstanceProps, Omit<ButtonProps, 'type' | 'danger' | 'size' | 'variant' | 'color'> {
  variant?: TiaButtonVariant;
  size?: TiaSize;
  /** Button text; wins over `children` so customization can replace it. */
  label?: ReactNode;
}

const VARIANTS: Record<TiaButtonVariant, Pick<ButtonProps, 'type' | 'danger'>> = {
  primary: { type: 'primary' },
  default: { type: 'default' },
  dashed: { type: 'dashed' },
  text: { type: 'text' },
  link: { type: 'link' },
  danger: { type: 'primary', danger: true },
};

/** Action button. Use `aria-label` when it shows only an icon. */
export function TiaButton(input: TiaButtonProps) {
  const {
    tiaId,
    variant = 'default',
    size = 'middle',
    label,
    children,
    ...rest
  } = useTiaOverrides('Button', input);
  return (
    <Button {...VARIANTS[variant]} size={size} {...tiaDataAttrs('Button', tiaId)} {...rest}>
      {label ?? children}
    </Button>
  );
}

export const tiaButtonAllowlist: TiaAllowlist = {
  component: 'Button',
  tokens: {
    borderRadius: radiusControl,
    fontWeight: { control: 'number', min: 400, max: 700, step: 100 },
  },
  props: {
    variant: {
      control: 'enum',
      options: ['primary', 'default', 'dashed', 'text', 'link', 'danger'],
    },
    size: sizeControl,
    label: { control: 'key' },
  },
};
