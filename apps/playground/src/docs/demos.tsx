import { useState } from 'react';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { FileTextOutlined, HomeOutlined, SettingOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import {
  TiaAppShell,
  TiaButton,
  TiaCard,
  TiaCheckbox,
  TiaConfirmModal,
  TiaDatePicker,
  TiaDrawer,
  TiaEmpty,
  TiaInput,
  TiaModal,
  TiaNumber,
  TiaProgress,
  TiaRadio,
  TiaRangePicker,
  TiaSearchBar,
  TiaSelect,
  TiaSpin,
  TiaSwitch,
  TiaTable,
  TiaTabs,
  TiaTag,
  TiaTree,
  useTiaToast,
} from '@tiaui/ui';

// Live examples on each component page. Texts come from the catalog, so they follow the language.

interface Row {
  no: string;
  customer: string;
}

const ROWS: Row[] = Array.from({ length: 12 }, (_, i) => ({
  no: `SO-${1001 + i}`,
  customer: ['Lumen Foods', 'Harbor Tools', 'Kite Textiles'][i % 3] ?? '',
}));

function AppShellDemo() {
  const { t } = useTranslation();
  return (
    <div className="pg-demo-frame">
      <TiaAppShell
        tiaId="demo.appShell"
        brand={t('app.title.name')}
        menuItems={[
          { key: 'home', label: t('nav.menu.dashboard'), icon: <HomeOutlined /> },
          { key: 'orders', label: t('nav.menu.list'), icon: <FileTextOutlined /> },
          { key: 'settings', label: t('nav.menu.guide'), icon: <SettingOutlined /> },
        ]}
        breadcrumb={[t('app.title.name'), t('nav.menu.dashboard')]}
      >
        <TiaCard title={t('dashboard.metric.orders')}>23</TiaCard>
      </TiaAppShell>
    </div>
  );
}

function CardDemo() {
  const { t } = useTranslation();
  return (
    <TiaCard tiaId="demo.card" title={t('dashboard.title.recent')} style={{ maxWidth: 360 }}>
      {t('order.message.noMatch')}
    </TiaCard>
  );
}

function ButtonDemo() {
  const { t } = useTranslation();
  return (
    <Flex gap="small" wrap>
      <TiaButton tiaId="demo.button" variant="primary" label={t('common.action.save')} />
      <TiaButton label={t('common.action.cancel')} />
      <TiaButton variant="dashed" label={t('common.action.export')} />
      <TiaButton variant="danger" label={t('common.action.delete')} />
      <TiaButton variant="link" label={t('common.action.history')} />
    </Flex>
  );
}

function InputDemo() {
  const { t } = useTranslation();
  return (
    <Flex vertical gap="small" style={{ maxWidth: 320 }}>
      <TiaInput
        tiaId="demo.input"
        placeholder={t('auth.field.username')}
        aria-label={t('auth.field.username')}
      />
      <TiaInput
        secret
        placeholder={t('auth.field.password')}
        aria-label={t('auth.field.password')}
      />
    </Flex>
  );
}

function NumberDemo() {
  const { t } = useTranslation();
  return (
    <TiaNumber
      tiaId="demo.number"
      aria-label={t('order.field.quantity')}
      min={1}
      max={99}
      defaultValue={1}
    />
  );
}

function SelectDemo() {
  const { t } = useTranslation();
  const options = (['open', 'done', 'late'] as const).map((s) => ({
    value: s,
    label: t(`order.status.${s}`),
  }));
  return (
    <Flex vertical gap="small" style={{ maxWidth: 320 }}>
      <TiaSelect tiaId="demo.select" aria-label={t('order.field.status')} options={options} />
      <TiaSelect
        aria-label={t('order.field.status')}
        mode="multiple"
        options={options}
        defaultValue={['open']}
      />
    </Flex>
  );
}

function DatePickerDemo() {
  return <TiaDatePicker tiaId="demo.datePicker" />;
}

function RangePickerDemo() {
  return <TiaRangePicker tiaId="demo.rangePicker" />;
}

function CheckboxDemo() {
  const { t } = useTranslation();
  return <TiaCheckbox tiaId="demo.checkbox" label={t('order.field.notify')} defaultChecked />;
}

function RadioDemo() {
  const { t } = useTranslation();
  const options = ['low', 'normal', 'high'].map((p) => ({
    value: p,
    label: t(`order.priority.${p}`),
  }));
  return (
    <Flex vertical gap="middle">
      <TiaRadio tiaId="demo.radio" options={options} defaultValue="normal" />
      <TiaRadio look="button" options={options} defaultValue="normal" />
    </Flex>
  );
}

function SwitchDemo() {
  const { t } = useTranslation();
  return <TiaSwitch tiaId="demo.switch" aria-label={t('order.field.urgent')} defaultChecked />;
}

function SearchBarDemo() {
  const { t } = useTranslation();
  const [keyword, setKeyword] = useState('');
  return (
    <TiaSearchBar tiaId="demo.searchBar" onSearch={() => undefined} onReset={() => setKeyword('')}>
      <TiaInput
        placeholder={t('order.field.keyword')}
        aria-label={t('order.field.keyword')}
        value={keyword}
        onValueChange={setKeyword}
      />
      <TiaSelect
        aria-label={t('order.field.status')}
        placeholder={t('order.field.status')}
        options={[]}
      />
    </TiaSearchBar>
  );
}

const sortedColumn = (field: keyof Row, title: string) => ({
  title,
  dataIndex: field,
  key: field,
  sorter: (a: Row, b: Row) => a[field].localeCompare(b[field]),
});

function TableDemo() {
  const { t } = useTranslation();
  const columns = [
    sortedColumn('no', t('order.column.no')),
    sortedColumn('customer', t('order.column.customer')),
  ];
  return (
    <TiaTable<Row>
      tiaId="demo.table"
      rowKey="no"
      columns={columns}
      dataSource={ROWS}
      pagination={{ pageSize: 5 }}
    />
  );
}

function TabsDemo() {
  const { t } = useTranslation();
  return (
    <TiaTabs
      tiaId="demo.tabs"
      items={['all', 'open', 'done'].map((key) => ({
        key,
        label: t(`order.tab.${key}`),
        children: t(`order.tab.${key}`),
      }))}
    />
  );
}

function TreeDemo() {
  return (
    <TiaTree
      tiaId="demo.tree"
      defaultExpandAll
      treeData={[
        {
          key: 'n',
          title: 'WH-North',
          children: [
            { key: 'a1', title: 'A-01' },
            { key: 'a2', title: 'A-02' },
          ],
        },
        { key: 's', title: 'WH-South', children: [{ key: 'b1', title: 'B-01' }] },
      ]}
    />
  );
}

function TagDemo() {
  const { t } = useTranslation();
  return (
    <Flex gap="small">
      <TiaTag tiaId="demo.tag" status="info" label={t('order.status.open')} />
      <TiaTag status="success" label={t('order.status.done')} />
      <TiaTag status="error" label={t('order.status.late')} />
    </Flex>
  );
}

function ProgressDemo() {
  return (
    <Flex vertical gap="middle" style={{ maxWidth: 360 }}>
      <TiaProgress tiaId="demo.progress" percent={64} />
      <TiaProgress percent={100} status="success" />
      <TiaProgress look="circle" size="small" percent={30} />
      <TiaProgress percent="not a number" />
    </Flex>
  );
}

function EmptyDemo() {
  return <TiaEmpty tiaId="demo.empty" look="default" />;
}

function ModalDemo() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <TiaButton label={t('common.action.edit')} onClick={() => setOpen(true)} />
      <TiaModal
        tiaId="demo.modal"
        title={t('order.title.edit')}
        open={open}
        onOpenChange={setOpen}
        onOk={() => setOpen(false)}
      >
        <TiaInput aria-label={t('order.field.customer')} defaultValue="Lumen Foods" />
      </TiaModal>
    </>
  );
}

function ConfirmModalDemo() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <TiaButton variant="danger" label={t('common.action.delete')} onClick={() => setOpen(true)} />
      <TiaConfirmModal
        tiaId="demo.confirmModal"
        tone="danger"
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => undefined}
      >
        {t('order.message.deleteQuestion')}
      </TiaConfirmModal>
    </>
  );
}

function DrawerDemo() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <TiaButton label={t('common.action.history')} onClick={() => setOpen(true)} />
      <TiaDrawer
        tiaId="demo.drawer"
        title={t('order.title.history')}
        open={open}
        onOpenChange={setOpen}
      >
        {t('order.history.created')}
      </TiaDrawer>
    </>
  );
}

function ToastDemo() {
  const { t } = useTranslation();
  const toast = useTiaToast();
  return (
    <Flex gap="small">
      <TiaButton
        label={t('common.action.save')}
        onClick={() => toast.success(t('common.message.saved'))}
      />
      <TiaButton
        label={t('common.action.delete')}
        onClick={() => toast.info(t('common.message.deleted'))}
      />
    </Flex>
  );
}

function SpinDemo() {
  const { t } = useTranslation();
  return (
    <TiaSpin tiaId="demo.spin">
      <TiaCard title={t('dashboard.title.recent')} style={{ maxWidth: 360 }}>
        {t('order.message.noMatch')}
      </TiaCard>
    </TiaSpin>
  );
}

/** Live demo per component key. */
export const demos: Record<string, ComponentType> = {
  AppShell: AppShellDemo,
  Card: CardDemo,
  Button: ButtonDemo,
  Input: InputDemo,
  Number: NumberDemo,
  Select: SelectDemo,
  DatePicker: DatePickerDemo,
  RangePicker: RangePickerDemo,
  Checkbox: CheckboxDemo,
  Radio: RadioDemo,
  Switch: SwitchDemo,
  SearchBar: SearchBarDemo,
  Table: TableDemo,
  Tabs: TabsDemo,
  Tree: TreeDemo,
  Tag: TagDemo,
  Progress: ProgressDemo,
  Empty: EmptyDemo,
  Modal: ModalDemo,
  ConfirmModal: ConfirmModalDemo,
  Drawer: DrawerDemo,
  Toast: ToastDemo,
  Spin: SpinDemo,
};
