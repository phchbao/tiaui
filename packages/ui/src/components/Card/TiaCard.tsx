import { Card } from 'antd';
import type { CardProps } from 'antd';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaCardProps
  extends TiaInstanceProps, Omit<CardProps, 'size' | 'variant' | 'bordered'> {
  size?: 'small' | 'default';
  variant?: 'outlined' | 'borderless';
}

/** Content container with optional title and extra actions. Semantic parts: header, body, title, extra. */
export function TiaCard(input: TiaCardProps) {
  const { tiaId, size = 'default', variant = 'outlined', ...rest } = useTiaOverrides('Card', input);
  return <Card size={size} variant={variant} {...tiaDataAttrs('Card', tiaId)} {...rest} />;
}

export const tiaCardAllowlist: TiaAllowlist = {
  component: 'Card',
  tokens: {
    headerBg: { control: 'color' },
    bodyPadding: { control: 'number', min: 8, max: 48 },
  },
  props: {
    size: { control: 'enum', options: ['small', 'default'] },
    variant: { control: 'enum', options: ['outlined', 'borderless'] },
    title: { control: 'key' },
  },
};
