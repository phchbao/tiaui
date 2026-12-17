/**
 * Built-in texts rendered by kit components. Hosts may translate these keys through their own `t`;
 * when they do not, these English/Vietnamese defaults are used.
 */
export const tiaBuiltinMessages: Record<string, Record<string, string>> = {
  'tia.table.total': { en: 'Total {n} items', vi: 'Tổng {n} dòng' },
  'tia.empty.description': { en: 'No data', vi: 'Không có dữ liệu' },
  'tia.modal.ok': { en: 'OK', vi: 'Đồng ý' },
  'tia.modal.cancel': { en: 'Cancel', vi: 'Hủy' },
  'tia.modal.close': { en: 'Close', vi: 'Đóng' },
  'tia.confirm.title': { en: 'Are you sure?', vi: 'Bạn có chắc không?' },
  'tia.search.submit': { en: 'Search', vi: 'Tìm kiếm' },
  'tia.search.reset': { en: 'Reset', vi: 'Đặt lại' },
  'tia.select.placeholder': { en: 'Select', vi: 'Chọn' },
  'tia.date.placeholder': { en: 'Select date', vi: 'Chọn ngày' },
  'tia.range.startPlaceholder': { en: 'Start date', vi: 'Từ ngày' },
  'tia.range.endPlaceholder': { en: 'End date', vi: 'Đến ngày' },
  'tia.shell.collapse': { en: 'Collapse menu', vi: 'Thu gọn menu' },
  'tia.shell.expand': { en: 'Expand menu', vi: 'Mở rộng menu' },
  'tia.spin.loading': { en: 'Loading', vi: 'Đang tải' },
};

export type TiaParams = Record<string, string | number>;

/** Replaces `{name}` placeholders; unknown placeholders are kept. */
export function interpolate(text: string, params?: TiaParams): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    params[name] === undefined ? match : String(params[name]),
  );
}
