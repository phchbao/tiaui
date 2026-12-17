import { Progress } from 'antd';
import type { ProgressProps } from 'antd';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaProgressProps
  extends TiaInstanceProps, Omit<ProgressProps, 'percent' | 'type' | 'size' | 'status'> {
  /** Number or numeric string; clamped to 0–100. Missing or invalid shows an em dash. */
  percent?: number | string | null;
  look?: 'line' | 'circle';
  size?: 'small' | 'default';
  status?: 'normal' | 'active' | 'success' | 'error';
}

/** Parses and clamps a percentage, or returns `null` when it is missing or invalid. */
export function normalizePercent(percent: TiaProgressProps['percent']): number | null {
  if (percent === null || percent === undefined || percent === '') return null;
  const value = typeof percent === 'number' ? percent : Number(percent);
  if (!Number.isFinite(value)) return null;
  return Math.min(100, Math.max(0, value));
}

/** Progress bar or ring. */
export function TiaProgress(input: TiaProgressProps) {
  const props = useTiaOverrides('Progress', input);
  const { tiaId, percent, look = 'line', size = 'default', status = 'normal', ...rest } = props;
  const value = normalizePercent(percent);
  const attrs = tiaDataAttrs('Progress', tiaId);
  if (value === null) return <span {...attrs}>—</span>;
  return (
    <Progress
      percent={value}
      type={look}
      size={look === 'circle' && size === 'small' ? 64 : size}
      status={status === 'error' ? 'exception' : status}
      {...attrs}
      {...rest}
    />
  );
}

export const tiaProgressAllowlist: TiaAllowlist = {
  component: 'Progress',
  tokens: { defaultColor: { control: 'color' }, remainingColor: { control: 'color' } },
  props: {
    look: { control: 'enum', options: ['line', 'circle'] },
    size: { control: 'enum', options: ['small', 'default'] },
    showInfo: { control: 'boolean' },
  },
};
