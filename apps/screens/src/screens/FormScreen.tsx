import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { FormOutlined } from '@ant-design/icons';
import { Col, Flex, Form, Row } from 'antd';
import {
  TiaButton,
  TiaCard,
  TiaCheckbox,
  TiaDatePicker,
  TiaInput,
  TiaNumber,
  TiaRadio,
  TiaRangePicker,
  TiaSelect,
  TiaSwitch,
  useTiaToast,
} from '@tiaui/ui';
import type { SampleScreen } from '../types';

const WAREHOUSES = ['WH-North', 'WH-South', 'WH-East'].map((w) => ({ value: w, label: w }));

interface FormFieldProps {
  md: number;
  label: string;
  htmlFor?: string;
  children: ReactNode;
}

function FormField({ md, label, htmlFor, children }: FormFieldProps) {
  return (
    <Col xs={24} md={md}>
      <Form.Item label={label} htmlFor={htmlFor}>
        {children}
      </Form.Item>
    </Col>
  );
}

function OrderFields() {
  const { t } = useTranslation();
  return (
    <>
      <FormField md={12} label={t('order.field.customer')} htmlFor="form-customer">
        <TiaInput tiaId="form.customer" id="form-customer" />
      </FormField>
      <FormField md={6} label={t('order.field.quantity')} htmlFor="form-quantity">
        <TiaNumber
          tiaId="form.quantity"
          id="form-quantity"
          min={1}
          defaultValue={1}
          style={{ width: '100%' }}
        />
      </FormField>
      <FormField md={6} label={t('order.field.warehouse')} htmlFor="form-warehouse">
        <TiaSelect tiaId="form.warehouse" id="form-warehouse" options={WAREHOUSES} />
      </FormField>
    </>
  );
}

function OrderSchedule() {
  const { t } = useTranslation();
  return (
    <>
      <FormField md={12} label={t('order.field.dueDate')} htmlFor="form-due">
        <TiaDatePicker tiaId="form.dueDate" id="form-due" style={{ width: '100%' }} />
      </FormField>
      <FormField md={12} label={t('order.field.period')}>
        <TiaRangePicker tiaId="form.period" style={{ width: '100%' }} />
      </FormField>
    </>
  );
}

function OrderSettings() {
  const { t } = useTranslation();
  const priorities = ['low', 'normal', 'high'].map((p) => ({
    value: p,
    label: t(`order.priority.${p}`),
  }));
  return (
    <>
      <FormField md={12} label={t('order.field.priority')}>
        <TiaRadio tiaId="form.priority" look="button" options={priorities} defaultValue="normal" />
      </FormField>
      <FormField md={12} label={t('order.field.urgent')}>
        <TiaSwitch tiaId="form.urgent" aria-label={t('order.field.urgent')} />
      </FormField>
    </>
  );
}

function FormActions() {
  const { t } = useTranslation();
  const toast = useTiaToast();
  return (
    <Flex gap="small" justify="end" style={{ marginTop: 24 }}>
      <TiaButton tiaId="form.cancel" label={t('common.action.cancel')} />
      <TiaButton
        tiaId="form.save"
        variant="primary"
        label={t('common.action.save')}
        onClick={() => toast.success(t('common.message.saved'))}
      />
    </Flex>
  );
}

function FormScreen() {
  const { t } = useTranslation();
  return (
    <TiaCard tiaId="form.card" title={t('order.title.new')}>
      <Form layout="vertical" component="div">
        <Row gutter={16}>
          <OrderFields />
          <OrderSchedule />
          <OrderSettings />
        </Row>
        <TiaCheckbox tiaId="form.notify" label={t('order.field.notify')} defaultChecked />
        <FormActions />
      </Form>
    </TiaCard>
  );
}

export const formScreen: SampleScreen = {
  id: 'form',
  titleKey: 'nav.menu.form',
  icon: <FormOutlined />,
  Component: FormScreen,
  instances: [
    { tiaId: 'form.card', component: 'Card', textKeys: { title: 'order.title.new' } },
    { tiaId: 'form.customer', component: 'Input', textKeys: { label: 'order.field.customer' } },
    { tiaId: 'form.quantity', component: 'Number', textKeys: { label: 'order.field.quantity' } },
    { tiaId: 'form.warehouse', component: 'Select', textKeys: { label: 'order.field.warehouse' } },
    { tiaId: 'form.dueDate', component: 'DatePicker', textKeys: { label: 'order.field.dueDate' } },
    { tiaId: 'form.period', component: 'RangePicker', textKeys: { label: 'order.field.period' } },
    {
      tiaId: 'form.priority',
      component: 'Radio',
      textKeys: {
        label: 'order.field.priority',
        'options.low': 'order.priority.low',
        'options.normal': 'order.priority.normal',
        'options.high': 'order.priority.high',
      },
    },
    { tiaId: 'form.urgent', component: 'Switch', textKeys: { 'aria-label': 'order.field.urgent' } },
    { tiaId: 'form.notify', component: 'Checkbox', textKeys: { label: 'order.field.notify' } },
    { tiaId: 'form.cancel', component: 'Button', textKeys: { label: 'common.action.cancel' } },
    { tiaId: 'form.save', component: 'Button', textKeys: { label: 'common.action.save' } },
    { tiaId: 'form.toast', component: 'Toast', textKeys: { content: 'common.message.saved' } },
  ],
};
