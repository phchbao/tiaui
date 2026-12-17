import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { TiaConfig } from '@tiaui/config';
import { ConfiguredApp, overrideResolverFromConfig } from './index';

describe('ConfiguredApp', () => {
  it('applies config messages, languages and instance overrides', async () => {
    const config: TiaConfig = {
      schemaVersion: 1,
      messages: { 'auth.action.signIn': { en: 'Log in', vi: 'Vào hệ thống' } },
      instances: { 'login.submit': { component: 'Button', props: { variant: 'danger' } } },
    };
    render(<ConfiguredApp config={config} lang="vi" screenId="login" />);
    const button = await screen.findByRole('button', { name: 'Vào hệ thống' });
    expect(button.className).toContain('dangerous');
  });

  it('translates key-picker props and keeps others as they are', () => {
    const config: TiaConfig = {
      schemaVersion: 1,
      screens: { list: { components: { Button: { props: { size: 'small' } } } } },
      instances: { 'list.export': { component: 'Button', props: { label: 'common.action.save' } } },
    };
    const resolve = overrideResolverFromConfig(config, (key) => `T(${key})`);
    expect(resolve({ tiaId: 'list.export', component: 'Button', screenId: 'list' })).toEqual({
      size: 'small',
      label: 'T(common.action.save)',
    });
  });
});
