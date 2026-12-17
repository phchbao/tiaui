import { DatePicker } from 'antd';
import type { GetProps } from 'antd';
import type { Dayjs } from 'dayjs';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';
import './TiaRangePicker.css';

type AntRangeProps = GetProps<typeof DatePicker.RangePicker>;
export type TiaDateRange = [Dayjs | null, Dayjs | null] | null;

export interface TiaRangePickerProps
  extends
    TiaInstanceProps,
    Omit<AntRangeProps, 'value' | 'defaultValue' | 'onChange' | 'size' | 'variant'> {
  value?: TiaDateRange;
  defaultValue?: TiaDateRange;
  onValueChange?: (value: TiaDateRange) => void;
  size?: TiaSize;
  variant?: 'outlined' | 'filled' | 'borderless';
}

/** Pick a start and end date. */
export function TiaRangePicker(input: TiaRangePickerProps) {
  const text = useTiaText();
  const props = useTiaOverrides('RangePicker', input);
  const { tiaId, value, defaultValue = null, onValueChange, ...pickerProps } = props;
  const { size = 'middle', placeholder, className, ...rest } = pickerProps;
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  return (
    <DatePicker.RangePicker
      size={size}
      value={current}
      onChange={(next) => setCurrent(next ? [next[0], next[1]] : null)}
      placeholder={
        placeholder ?? [text('tia.range.startPlaceholder'), text('tia.range.endPlaceholder')]
      }
      className={['tia-range-picker', className].filter(Boolean).join(' ')}
      {...tiaDataAttrs('RangePicker', tiaId)}
      {...rest}
    />
  );
}

export const tiaRangePickerAllowlist: TiaAllowlist = {
  component: 'RangePicker',
  themeKey: 'DatePicker',
  tokens: { cellActiveWithRangeBg: { control: 'color' } },
  props: {
    size: sizeControl,
    variant: { control: 'enum', options: ['outlined', 'filled', 'borderless'] },
    format: { control: 'enum', options: ['YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY'] },
    allowClear: { control: 'boolean' },
  },
  builtinKeys: ['tia.range.startPlaceholder', 'tia.range.endPlaceholder'],
};
