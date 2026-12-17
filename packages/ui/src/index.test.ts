import { describe, expect, it } from 'vitest';
import * as ui from './index';

const COMPONENTS = [
  'AppShell',
  'Card',
  'Button',
  'Input',
  'Number',
  'Select',
  'DatePicker',
  'RangePicker',
  'Checkbox',
  'Radio',
  'Switch',
  'Table',
  'SearchBar',
  'Tabs',
  'Tree',
  'Tag',
  'Progress',
  'Modal',
  'ConfirmModal',
  'Drawer',
  'Toast',
  'Empty',
  'Spin',
];

describe('@tiaui/ui exports', () => {
  it.each(COMPONENTS)('exports %s and its allowlist', (name) => {
    const exported =
      name === 'Toast' ? ui.useTiaToast : (ui as Record<string, unknown>)[`Tia${name}`];
    expect(typeof exported).toBe('function');
    expect(ui.tiaAllowlists[name]?.component).toBe(name);
  });

  it('exports the provider, global allowlist and built-in messages', () => {
    expect(typeof ui.TiaProvider).toBe('function');
    expect(ui.tiaAllowlists.global).toBe(ui.tiaGlobalAllowlist);
    expect(Object.keys(ui.tiaAllowlists)).toHaveLength(COMPONENTS.length + 1);
    expect(ui.tiaBuiltinMessages['tia.table.total']?.vi).toBeTruthy();
  });
});
