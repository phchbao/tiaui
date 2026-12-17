import type { AllowlistMap } from './types';

/** Small allowlist fixture shared by the config tests. */
export const testAllowlists: AllowlistMap = {
  global: {
    component: 'global',
    tokens: {
      colorPrimary: { control: 'color' },
      borderRadius: { control: 'number', min: 0, max: 24 },
    },
    props: {},
  },
  Button: {
    component: 'Button',
    tokens: { borderRadius: { control: 'number', min: 0, max: 24 } },
    props: {
      size: { control: 'enum', options: ['small', 'middle', 'large'] },
      label: { control: 'key' },
    },
  },
  Table: {
    component: 'Table',
    tokens: {},
    props: { bordered: { control: 'boolean' } },
    builtinKeys: ['tia.table.total'],
  },
};
