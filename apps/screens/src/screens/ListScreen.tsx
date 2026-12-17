import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DownloadOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import {
  TiaButton,
  TiaEmpty,
  TiaInput,
  TiaSearchBar,
  TiaSelect,
  TiaSpin,
  TiaTable,
  TiaTabs,
  TiaTag,
  useTiaToast,
} from '@tiaui/ui';
import type { SampleScreen } from '../types';
import { formatAmount, orders, STATUS_TONE } from '../data';
import type { Order } from '../data';

interface Filter {
  keyword: string;
  status: string | null;
  tab: string;
}

const EMPTY_FILTER: Filter = { keyword: '', status: null, tab: 'all' };

function matches(order: Order, filter: Filter) {
  const keyword = filter.keyword.trim().toLowerCase();
  if (keyword && !`${order.no} ${order.customer}`.toLowerCase().includes(keyword)) return false;
  if (filter.status && order.status !== filter.status) return false;
  return filter.tab === 'all' || order.status === filter.tab;
}

type Translate = ReturnType<typeof useTranslation>['t'];

function textColumn(t: Translate, key: 'no' | 'customer') {
  return {
    title: t(`order.column.${key}`),
    dataIndex: key,
    key,
    sorter: (a: Order, b: Order) => a[key].localeCompare(b[key]),
  };
}

function orderColumns(t: Translate, language: string) {
  return [
    textColumn(t, 'no'),
    textColumn(t, 'customer'),
    {
      title: t('order.column.amount'),
      key: 'amount',
      align: 'right' as const,
      sorter: (a: Order, b: Order) => a.amount - b.amount,
      render: (_: unknown, row: Order) => formatAmount(row.amount, language),
    },
    {
      title: t('order.column.status'),
      key: 'status',
      render: (_: unknown, row: Order) => (
        <TiaTag status={STATUS_TONE[row.status]} label={t(`order.status.${row.status}`)} />
      ),
    },
  ];
}

interface StatusSelectProps {
  value: string | null;
  onChange: (status: string | null) => void;
}

function StatusSelect({ value, onChange }: StatusSelectProps) {
  const { t } = useTranslation();
  const options = (['open', 'done', 'late'] as const).map((s) => ({
    value: s,
    label: t(`order.status.${s}`),
  }));
  return (
    <TiaSelect
      tiaId="list.status"
      placeholder={t('order.field.status')}
      aria-label={t('order.field.status')}
      options={options}
      allowClear
      value={value}
      onValueChange={(status) => onChange(typeof status === 'string' ? status : null)}
    />
  );
}

function useListFilter() {
  const [draft, setDraft] = useState(EMPTY_FILTER);
  const [filter, setFilter] = useState(EMPTY_FILTER);
  const [loading, setLoading] = useState(false);
  const search = (next: Filter) => {
    setLoading(true);
    setTimeout(() => {
      setFilter(next);
      setLoading(false);
    }, 300);
  };
  const reset = () => {
    setDraft(EMPTY_FILTER);
    search(EMPTY_FILTER);
  };
  return { draft, setDraft, filter, setFilter, loading, search, reset };
}

interface ListSearchProps {
  draft: Filter;
  onDraftChange: (draft: Filter) => void;
  onSearch: () => void;
  onReset: () => void;
}

function ListSearch({ draft, onDraftChange, onSearch, onReset }: ListSearchProps) {
  const { t } = useTranslation();
  return (
    <TiaSearchBar tiaId="list.search" onSearch={onSearch} onReset={onReset}>
      <TiaInput
        tiaId="list.keyword"
        placeholder={t('order.field.keyword')}
        aria-label={t('order.field.keyword')}
        value={draft.keyword}
        onValueChange={(keyword) => onDraftChange({ ...draft, keyword })}
      />
      <StatusSelect
        value={draft.status}
        onChange={(status) => onDraftChange({ ...draft, status })}
      />
    </TiaSearchBar>
  );
}

interface ListToolbarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
}

function ListToolbar({ filter, onFilterChange }: ListToolbarProps) {
  const { t } = useTranslation();
  const toast = useTiaToast();
  return (
    <Flex justify="space-between" align="center">
      <TiaTabs
        tiaId="list.tabs"
        activeKey={filter.tab}
        onActiveKeyChange={(tab) => onFilterChange({ ...filter, tab })}
        items={['all', 'open', 'done'].map((key) => ({ key, label: t(`order.tab.${key}`) }))}
      />
      <TiaButton
        tiaId="list.export"
        icon={<DownloadOutlined />}
        label={t('common.action.export')}
        onClick={() => toast.success(t('common.message.exported'))}
      />
    </Flex>
  );
}

interface ListTableProps {
  filter: Filter;
}

function ListTable({ filter }: ListTableProps) {
  const { t, i18n } = useTranslation();
  return (
    <TiaTable<Order>
      tiaId="list.table"
      rowKey="no"
      columns={orderColumns(t, i18n.language)}
      dataSource={orders.filter((o) => matches(o, filter))}
      locale={{
        emptyText: <TiaEmpty tiaId="list.empty" description={t('order.message.noMatch')} />,
      }}
    />
  );
}

function ListScreen() {
  const { draft, setDraft, filter, setFilter, loading, search, reset } = useListFilter();
  return (
    <Flex vertical gap="middle">
      <ListSearch
        draft={draft}
        onDraftChange={setDraft}
        onSearch={() => search(draft)}
        onReset={reset}
      />
      <ListToolbar filter={filter} onFilterChange={setFilter} />
      <TiaSpin tiaId="list.loading" spinning={loading}>
        <ListTable filter={filter} />
      </TiaSpin>
    </Flex>
  );
}

export const listScreen: SampleScreen = {
  id: 'list',
  titleKey: 'nav.menu.list',
  icon: <UnorderedListOutlined />,
  Component: ListScreen,
  instances: [
    { tiaId: 'list.search', component: 'SearchBar' },
    { tiaId: 'list.keyword', component: 'Input', textKeys: { placeholder: 'order.field.keyword' } },
    { tiaId: 'list.status', component: 'Select', textKeys: { placeholder: 'order.field.status' } },
    {
      tiaId: 'list.tabs',
      component: 'Tabs',
      textKeys: {
        'items.all': 'order.tab.all',
        'items.open': 'order.tab.open',
        'items.done': 'order.tab.done',
      },
    },
    { tiaId: 'list.export', component: 'Button', textKeys: { label: 'common.action.export' } },
    { tiaId: 'list.toast', component: 'Toast', textKeys: { content: 'common.message.exported' } },
    { tiaId: 'list.loading', component: 'Spin' },
    {
      tiaId: 'list.table',
      component: 'Table',
      textKeys: {
        'columns.no': 'order.column.no',
        'columns.customer': 'order.column.customer',
        'columns.amount': 'order.column.amount',
        'columns.status': 'order.column.status',
      },
    },
    { tiaId: 'list.empty', component: 'Empty', textKeys: { description: 'order.message.noMatch' } },
  ],
};
