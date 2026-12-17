import { DatePicker } from 'antd';
import type { DatePickerProps } from 'antd';
import type { Dayjs } from 'dayjs';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';
import './TiaDatePicker.css';

export interface TiaDatePickerProps
  extends
    TiaInstanceProps,
    Omit<DatePickerProps, 'value' | 'defaultValue' | 'onChange' | 'size' | 'variant' | 'multiple'> {
  value?: Dayjs | null;
  defaultValue?: Dayjs | null;
  onValueChange?: (value: Dayjs | null) => void;
  size?: TiaSize;
  variant?: 'outlined' | 'filled' | 'borderless';
}

/** Pick a single date. Month names and week start follow the active language. */
export function TiaDatePicker(input: TiaDatePickerProps) {
  const text = useTiaText();
  const props = useTiaOverrides('DatePicker', input);
  const { tiaId, value, defaultValue = null, onValueChange, ...pickerProps } = props;
  const { size = 'middle', placeholder, className, ...rest } = pickerProps;
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  return (
    <DatePicker
      size={size}
      value={current}
      onChange={(next: Dayjs | null) => setCurrent(next)}
      placeholder={placeholder ?? text('tia.date.placeholder')}
      className={['tia-date-picker', className].filter(Boolean).join(' ')}
      {...tiaDataAttrs('DatePicker', tiaId)}
      {...rest}
    />
  );
}

export const tiaDatePickerAllowlist: TiaAllowlist = {
  component: 'DatePicker',
  tokens: { cellActiveWithRangeBg: { control: 'color' } },
  props: {
    size: sizeControl,
    variant: { control: 'enum', options: ['outlined', 'filled', 'borderless'] },
    format: { control: 'enum', options: ['YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY'] },
    allowClear: { control: 'boolean' },
  },
  builtinKeys: ['tia.date.placeholder'],
};
