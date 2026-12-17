# TiaTable

```tsx
const columns = [
  { title: t('order.column.no'), dataIndex: 'no', key: 'no' },
  // Sorting: give the column a `sorter`; the header shows the sort icon.
  {
    title: t('order.column.amount'),
    dataIndex: 'amount',
    key: 'amount',
    sorter: (a, b) => a.amount - b.amount,
  },
];

<TiaTable<Order> rowKey="id" columns={columns} dataSource={orders} pagination={{ pageSize: 20 }} />;
```

| Prop                                    | Notes                                                       |
| --------------------------------------- | ----------------------------------------------------------- |
| `pagination`                            | `false` shows every row; or `{ pageSize, pageSizeOptions }` |
| `page` / `defaultPage` / `onPageChange` | Current page, controlled or not                             |
| `size`                                  | `small`, `middle` or `large`                                |

The total text (`tia.table.total`) and the empty state (`tia.empty.description`) are built in and
follow the active language. Column titles are your own texts: pass `t('…')`.

Sorting and filtering use antd column options as they are: `sorter`, `defaultSortOrder`,
`sortDirections`, `filters`, `onFilter`. For server-side sorting, set `sorter: true` and read the
sort from `onChange`.

**Customizable:** tokens `headerBg`, `rowHoverBg`, `cellPaddingBlock`; props `size`, `bordered`.
