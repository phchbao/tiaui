import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { DashboardOutlined } from '@ant-design/icons';
import { Col, Row, Statistic } from 'antd';
import { TiaCard, TiaProgress, TiaTable, TiaTag } from '@tiaui/ui';
import type { SampleScreen } from '../types';
import { formatAmount, orders, STATUS_TONE } from '../data';
import type { Order } from '../data';

interface MetricCardProps {
  tiaId: string;
  title: string;
  children: ReactNode;
}

function MetricCard({ tiaId, title, children }: MetricCardProps) {
  return (
    <Col xs={24} md={8}>
      <TiaCard tiaId={tiaId} style={{ height: '100%' }} title={title}>
        {children}
      </TiaCard>
    </Col>
  );
}

type Translate = ReturnType<typeof useTranslation>['t'];

function recentColumns(t: Translate) {
  return [
    { title: t('order.column.no'), dataIndex: 'no', key: 'no' },
    { title: t('order.column.customer'), dataIndex: 'customer', key: 'customer' },
    {
      title: t('order.column.status'),
      key: 'status',
      render: (_: unknown, row: Order) => (
        <TiaTag
          tiaId="dashboard.status"
          status={STATUS_TONE[row.status]}
          label={t(`order.status.${row.status}`)}
        />
      ),
    },
  ];
}

function RecentOrders() {
  const { t } = useTranslation();
  return (
    <TiaTable<Order>
      tiaId="dashboard.recent"
      rowKey="no"
      columns={recentColumns(t)}
      dataSource={orders.slice(0, 5)}
      pagination={false}
    />
  );
}

function DashboardScreen() {
  const { t, i18n } = useTranslation();
  const revenue = orders.reduce((sum, o) => sum + o.amount, 0);
  return (
    <Row gutter={[16, 16]} align="stretch">
      <MetricCard tiaId="dashboard.orders" title={t('dashboard.metric.orders')}>
        <Statistic value={orders.length} />
      </MetricCard>
      <MetricCard tiaId="dashboard.revenue" title={t('dashboard.metric.revenue')}>
        <Statistic value={formatAmount(revenue, i18n.language)} />
      </MetricCard>
      <MetricCard tiaId="dashboard.onTime" title={t('dashboard.metric.onTime')}>
        <TiaProgress tiaId="dashboard.onTimeProgress" percent={86} />
      </MetricCard>
      <Col span={24}>
        <TiaCard tiaId="dashboard.recentCard" title={t('dashboard.title.recent')}>
          <RecentOrders />
        </TiaCard>
      </Col>
    </Row>
  );
}

export const dashboardScreen: SampleScreen = {
  id: 'dashboard',
  titleKey: 'nav.menu.dashboard',
  icon: <DashboardOutlined />,
  Component: DashboardScreen,
  instances: [
    {
      tiaId: 'dashboard.orders',
      component: 'Card',
      textKeys: { title: 'dashboard.metric.orders' },
    },
    {
      tiaId: 'dashboard.revenue',
      component: 'Card',
      textKeys: { title: 'dashboard.metric.revenue' },
    },
    {
      tiaId: 'dashboard.onTime',
      component: 'Card',
      textKeys: { title: 'dashboard.metric.onTime' },
    },
    { tiaId: 'dashboard.onTimeProgress', component: 'Progress' },
    {
      tiaId: 'dashboard.recentCard',
      component: 'Card',
      textKeys: { title: 'dashboard.title.recent' },
    },
    {
      tiaId: 'dashboard.recent',
      component: 'Table',
      textKeys: {
        'columns.no': 'order.column.no',
        'columns.customer': 'order.column.customer',
        'columns.status': 'order.column.status',
      },
    },
    {
      tiaId: 'dashboard.status',
      component: 'Tag',
      textKeys: {
        'label.open': 'order.status.open',
        'label.done': 'order.status.done',
        'label.late': 'order.status.late',
      },
    },
  ],
};
