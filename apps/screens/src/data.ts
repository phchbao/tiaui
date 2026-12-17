import type { TiaStatus } from '@tiaui/ui';

/** Mock data for the sample screens. */
export interface Order {
  no: string;
  customer: string;
  amount: number;
  status: 'open' | 'done' | 'late';
}

export const STATUS_TONE: Record<Order['status'], TiaStatus> = {
  open: 'info',
  done: 'success',
  late: 'error',
};

const CUSTOMERS = ['Lumen Foods', 'Harbor Tools', 'Kite Textiles', 'Mosaic Home', 'Orbit Parts'];
const STATUSES: Order['status'][] = ['open', 'done', 'done', 'late', 'open'];

export const orders: Order[] = Array.from({ length: 23 }, (_, i) => ({
  no: `SO-${String(1001 + i)}`,
  customer: CUSTOMERS[i % CUSTOMERS.length] ?? '',
  amount: 1200 + ((i * 731) % 9000),
  status: STATUSES[i % STATUSES.length] ?? 'open',
}));

export const formatAmount = (amount: number, lang: string) =>
  new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }).format(amount);
