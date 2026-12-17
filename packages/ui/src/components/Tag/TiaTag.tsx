import { Tag } from 'antd';
import type { TagProps } from 'antd';
import type { ReactNode } from 'react';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaStatus } from '../../types';

export interface TiaTagProps extends TiaInstanceProps, Omit<TagProps, 'color'> {
  status?: TiaStatus;
  /** Tag text; wins over `children`. */
  label?: ReactNode;
}

const STATUS_COLOR: Record<TiaStatus, string | undefined> = {
  default: undefined,
  success: 'success',
  info: 'processing',
  warning: 'warning',
  error: 'error',
};

/** Short status or category label. Pair color with text; never rely on color alone. */
export function TiaTag(input: TiaTagProps) {
  const { tiaId, status = 'default', label, children, ...rest } = useTiaOverrides('Tag', input);
  return (
    <Tag color={STATUS_COLOR[status]} {...tiaDataAttrs('Tag', tiaId)} {...rest}>
      {label ?? children}
    </Tag>
  );
}

export const tiaTagAllowlist: TiaAllowlist = {
  component: 'Tag',
  tokens: { borderRadiusSM: { control: 'number', min: 0, max: 12 } },
  props: {
    status: { control: 'enum', options: ['default', 'success', 'info', 'warning', 'error'] },
    variant: { control: 'enum', options: ['filled', 'solid', 'outlined'] },
    label: { control: 'key' },
  },
};
