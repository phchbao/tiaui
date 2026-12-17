import { useTranslation } from 'react-i18next';
import { LoginOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import { TiaButton, TiaCard, TiaCheckbox, TiaInput } from '@tiaui/ui';
import type { SampleScreen } from '../types';

function LoginForm() {
  const { t } = useTranslation();
  return (
    <Flex vertical gap="middle">
      <TiaInput
        tiaId="login.username"
        placeholder={t('auth.field.username')}
        aria-label={t('auth.field.username')}
      />
      <TiaInput
        tiaId="login.password"
        secret
        placeholder={t('auth.field.password')}
        aria-label={t('auth.field.password')}
      />
      <TiaCheckbox tiaId="login.remember" label={t('auth.field.remember')} />
      <TiaButton tiaId="login.submit" variant="primary" block label={t('auth.action.signIn')} />
    </Flex>
  );
}

function LoginScreen() {
  const { t } = useTranslation();
  return (
    <Flex justify="center" style={{ paddingBlock: 48 }}>
      <TiaCard tiaId="login.card" title={t('auth.title.signIn')} style={{ width: 360 }}>
        <LoginForm />
      </TiaCard>
    </Flex>
  );
}

export const loginScreen: SampleScreen = {
  id: 'login',
  titleKey: 'nav.menu.login',
  icon: <LoginOutlined />,
  Component: LoginScreen,
  instances: [
    { tiaId: 'login.card', component: 'Card', textKeys: { title: 'auth.title.signIn' } },
    {
      tiaId: 'login.username',
      component: 'Input',
      textKeys: { placeholder: 'auth.field.username' },
    },
    {
      tiaId: 'login.password',
      component: 'Input',
      textKeys: { placeholder: 'auth.field.password' },
    },
    { tiaId: 'login.remember', component: 'Checkbox', textKeys: { label: 'auth.field.remember' } },
    { tiaId: 'login.submit', component: 'Button', textKeys: { label: 'auth.action.signIn' } },
  ],
};
