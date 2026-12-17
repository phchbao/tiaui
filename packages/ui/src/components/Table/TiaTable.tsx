import { Table } from 'antd';
import type { TableProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';
import { TiaEmpty } from '../Empty/TiaEmpty';

export interface TiaTablePagination {
  pageSize?: number;
  pageSizeOptions?: number[];
}

export interface TiaTableProps<T>
  extends TiaInstanceProps, Omit<TableProps<T>, 'pagination' | 'size'> {
  /** `false` shows every row without a pagination control. */
  pagination?: false | TiaTablePagination;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number, pageSize: number) => void;
  size?: TiaSize;
}

interface TablePageState extends Pick<TiaTableProps<object>, 'page' | 'onPageChange'> {
  defaultPage: number;
}

/** Antd pagination with the built-in total text and page state, or `false` when paging is off. */
function useTablePaging<T>(
  pagination: false | TiaTablePagination,
  { page, defaultPage, onPageChange }: TablePageState,
): TableProps<T>['pagination'] {
  const text = useTiaText();
  const [current, setCurrent] = useControllable(page, defaultPage);
  return (
    pagination && {
      current,
      pageSize: pagination.pageSize ?? 10,
      pageSizeOptions: pagination.pageSizeOptions,
      showTotal: (total) => text('tia.table.total', { n: total }),
      onChange: (next, pageSize) => {
        setCurrent(next);
        onPageChange?.(next, pageSize);
      },
    }
  );
}

/** Data table with built-in total text (`tia.table.total`) and empty state. */
export function TiaTable<T extends object>(input: TiaTableProps<T>) {
  const props = useTiaOverrides('Table', input);
  const { tiaId, pagination = {}, page, defaultPage = 1, onPageChange, ...tableProps } = props;
  const { size = 'middle', locale, ...rest } = tableProps;
  const paging = useTablePaging<T>(pagination, { page, defaultPage, onPageChange });
  return (
    <Table<T>
      size={size}
      pagination={paging}
      locale={{ emptyText: <TiaEmpty />, ...locale }}
      {...tiaDataAttrs('Table', tiaId)}
      {...rest}
    />
  );
}

export const tiaTableAllowlist: TiaAllowlist = {
  component: 'Table',
  tokens: {
    headerBg: { control: 'color' },
    rowHoverBg: { control: 'color' },
    cellPaddingBlock: { control: 'number', min: 4, max: 24 },
  },
  props: { size: sizeControl, bordered: { control: 'boolean' } },
  builtinKeys: ['tia.table.total', 'tia.empty.description'],
};
