import { describe, expect, it } from 'vitest';
import { resolveInstanceProps, resolveToken, screenTheme } from './resolve';
import type { TiaConfig } from './types';

const config: TiaConfig = {
  schemaVersion: 1,
  global: {
    tokens: { colorPrimary: '#1677ff' },
    components: { Button: { props: { size: 'large' } } },
  },
  screens: {
    list: {
      tokens: { colorPrimary: '#00aa55' },
      components: { Button: { tokens: { borderRadius: 2 }, props: { size: 'middle' } } },
    },
  },
  instances: { 'list.small': { component: 'Button', props: { size: 'small' } } },
};

describe('layer resolution', () => {
  it('screen token wins over global, other screens keep global', () => {
    expect(resolveToken(config, 'colorPrimary', 'list')).toBe('#00aa55');
    expect(resolveToken(config, 'colorPrimary', 'form')).toBe('#1677ff');
    expect(resolveToken(config, 'fontSize', 'form', 14)).toBe(14);
  });

  it('instance wins over screen, screen over global', () => {
    const props = (tiaId: string, screenId: string) =>
      resolveInstanceProps(config, { tiaId, component: 'Button', screenId });
    expect(props('list.small', 'list')).toEqual({ size: 'small' });
    expect(props('list.other', 'list')).toEqual({ size: 'middle' });
    expect(props('form.save', 'form')).toEqual({ size: 'large' });
  });

  it('builds antd theme fragments per screen', () => {
    expect(screenTheme(config, 'list')).toEqual({
      token: { colorPrimary: '#00aa55' },
      components: { Button: { borderRadius: 2 } },
    });
  });
});
