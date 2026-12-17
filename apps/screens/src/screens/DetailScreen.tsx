import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileTextOutlined } from '@ant-design/icons';
import { Col, Descriptions, Flex, Row, Timeline, Typography } from 'antd';
import {
  TiaButton,
  TiaCard,
  TiaConfirmModal,
  TiaDrawer,
  TiaInput,
  TiaModal,
  TiaTag,
  TiaTree,
  useTiaToast,
} from '@tiaui/ui';
import type { SampleScreen } from '../types';
import { formatAmount, orders } from '../data';
import type { Order } from '../data';

const AREAS = [
  {
    key: 'wh-north',
    title: 'WH-North',
    children: [
      { key: 'a-01', title: 'A-01' },
      { key: 'a-02', title: 'A-02' },
    ],
  },
  { key: 'wh-south', title: 'WH-South', children: [{ key: 'b-01', title: 'B-01' }] },
];

type Dialog = 'edit' | 'delete' | 'history' | null;

interface DetailActionsProps {
  onOpen: (dialog: Dialog) => void;
}

const ACTIONS = ['history', 'edit', 'delete'] as const;

function DetailActions({ onOpen }: DetailActionsProps) {
  const { t } = useTranslation();
  return (
    <Flex gap="small">
      {ACTIONS.map((action) => (
        <TiaButton
          key={action}
          tiaId={`detail.${action}`}
          variant={action === 'delete' ? 'danger' : 'default'}
          label={t(`common.action.${action}`)}
          onClick={() => onOpen(action)}
        />
      ))}
    </Flex>
  );
}

interface OrderProps {
  order: Order;
}

function OrderFacts({ order }: OrderProps) {
  const { t, i18n } = useTranslation();
  return (
    <Descriptions column={1}>
      <Descriptions.Item label={t('order.column.customer')}>{order.customer}</Descriptions.Item>
      <Descriptions.Item label={t('order.column.amount')}>
        {formatAmount(order.amount, i18n.language)}
      </Descriptions.Item>
      <Descriptions.Item label={t('order.column.status')}>
        <TiaTag tiaId="detail.status" status="info" label={t(`order.status.${order.status}`)} />
      </Descriptions.Item>
    </Descriptions>
  );
}

function OrderSummary({ order }: OrderProps) {
  const { t } = useTranslation();
  return (
    <Row gutter={24}>
      <Col xs={24} md={14}>
        <OrderFacts order={order} />
      </Col>
      <Col xs={24} md={10}>
        <Typography.Text type="secondary">{t('order.field.area')}</Typography.Text>
        <TiaTree
          tiaId="detail.areas"
          aria-label={t('order.field.area')}
          treeData={AREAS}
          defaultExpandAll
          defaultSelectedKey="a-01"
        />
      </Col>
    </Row>
  );
}

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface EditModalProps extends DialogProps {
  customer: string;
}

function EditModal({ open, onOpenChange, customer }: EditModalProps) {
  const { t } = useTranslation();
  const toast = useTiaToast();
  return (
    <TiaModal
      tiaId="detail.editModal"
      title={t('order.title.edit')}
      open={open}
      onOpenChange={onOpenChange}
      okLabel={t('common.action.save')}
      onOk={() => {
        onOpenChange(false);
        toast.success(t('common.message.saved'));
      }}
    >
      <TiaInput aria-label={t('order.field.customer')} defaultValue={customer} />
    </TiaModal>
  );
}

function DeleteConfirm({ open, onOpenChange }: DialogProps) {
  const { t } = useTranslation();
  const toast = useTiaToast();
  return (
    <TiaConfirmModal
      tiaId="detail.deleteConfirm"
      tone="danger"
      open={open}
      onOpenChange={onOpenChange}
      confirmLabel={t('common.action.delete')}
      onConfirm={() => toast.success(t('common.message.deleted'))}
    >
      {t('order.message.deleteQuestion')}
    </TiaConfirmModal>
  );
}

function HistoryDrawer({ open, onOpenChange }: DialogProps) {
  const { t } = useTranslation();
  return (
    <TiaDrawer
      tiaId="detail.historyDrawer"
      title={t('order.title.history')}
      open={open}
      onOpenChange={onOpenChange}
    >
      <Timeline
        items={[{ content: t('order.history.created') }, { content: t('order.history.shipped') }]}
      />
    </TiaDrawer>
  );
}

function DetailScreen() {
  const { t } = useTranslation();
  const [dialog, setDialog] = useState<Dialog>(null);
  const order = orders[0] ?? { no: '', customer: '', amount: 0, status: 'open' as const };
  const close = (open: boolean) => !open && setDialog(null);
  return (
    <TiaCard
      tiaId="detail.card"
      title={t('order.title.detail', { no: order.no })}
      extra={<DetailActions onOpen={setDialog} />}
    >
      <OrderSummary order={order} />
      <EditModal open={dialog === 'edit'} onOpenChange={close} customer={order.customer} />
      <DeleteConfirm open={dialog === 'delete'} onOpenChange={close} />
      <HistoryDrawer open={dialog === 'history'} onOpenChange={close} />
    </TiaCard>
  );
}

export const detailScreen: SampleScreen = {
  id: 'detail',
  titleKey: 'nav.menu.detail',
  icon: <FileTextOutlined />,
  Component: DetailScreen,
  instances: [
    { tiaId: 'detail.card', component: 'Card', textKeys: { title: 'order.title.detail' } },
    { tiaId: 'detail.history', component: 'Button', textKeys: { label: 'common.action.history' } },
    { tiaId: 'detail.edit', component: 'Button', textKeys: { label: 'common.action.edit' } },
    { tiaId: 'detail.delete', component: 'Button', textKeys: { label: 'common.action.delete' } },
    { tiaId: 'detail.status', component: 'Tag', textKeys: { label: 'order.status.open' } },
    { tiaId: 'detail.areas', component: 'Tree', textKeys: { 'aria-label': 'order.field.area' } },
    {
      tiaId: 'detail.editModal',
      component: 'Modal',
      textKeys: { title: 'order.title.edit', okLabel: 'common.action.save' },
    },
    {
      tiaId: 'detail.deleteConfirm',
      component: 'ConfirmModal',
      textKeys: { confirmLabel: 'common.action.delete', content: 'order.message.deleteQuestion' },
    },
    {
      tiaId: 'detail.historyDrawer',
      component: 'Drawer',
      textKeys: { title: 'order.title.history' },
    },
    {
      tiaId: 'detail.toast',
      component: 'Toast',
      textKeys: {
        'content.saved': 'common.message.saved',
        'content.deleted': 'common.message.deleted',
      },
    },
  ],
};
