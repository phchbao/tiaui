import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  TiaAppShell,
  TiaButton,
  TiaCard,
  TiaCheckbox,
  TiaDatePicker,
  TiaEmpty,
  TiaInput,
  TiaNumber,
  TiaProgress,
  TiaProvider,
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
} from './index';

const probe = { className: 'probe', style: { marginTop: 7 } };

const RENDERED: Record<string, (id: string) => ReactElement> = {
  AppShell: (id) => <TiaAppShell tiaId={id} {...probe} menuItems={[{ key: 'a', label: 'A' }]} />,
  Card: (id) => <TiaCard tiaId={id} {...probe} />,
  Button: (id) => <TiaButton tiaId={id} {...probe} label="Go" />,
  Input: (id) => <TiaInput tiaId={id} {...probe} />,
  Number: (id) => <TiaNumber tiaId={id} {...probe} />,
  Select: (id) => <TiaSelect tiaId={id} {...probe} options={[]} />,
  DatePicker: (id) => <TiaDatePicker tiaId={id} {...probe} />,
  RangePicker: (id) => <TiaRangePicker tiaId={id} {...probe} />,
  Checkbox: (id) => <TiaCheckbox tiaId={id} {...probe} />,
  Radio: (id) => <TiaRadio tiaId={id} {...probe} options={[{ value: 'a', label: 'A' }]} />,
  Switch: (id) => <TiaSwitch tiaId={id} {...probe} />,
  Table: (id) => <TiaTable tiaId={id} {...probe} columns={[]} dataSource={[]} />,
  SearchBar: (id) => <TiaSearchBar tiaId={id} {...probe} onSearch={() => undefined} />,
  Tabs: (id) => <TiaTabs tiaId={id} {...probe} items={[]} />,
  Tree: (id) => <TiaTree tiaId={id} {...probe} treeData={[]} />,
  Tag: (id) => <TiaTag tiaId={id} {...probe} label="T" />,
  Progress: (id) => <TiaProgress tiaId={id} {...probe} percent={10} />,
  Empty: (id) => <TiaEmpty tiaId={id} {...probe} />,
  Spin: (id) => <TiaSpin tiaId={id} {...probe} />,
};

describe('shared behavior', () => {
  it.each(Object.keys(RENDERED))(
    '%s passes className, style and data-tia attributes through',
    (name) => {
      const element = RENDERED[name];
      if (!element) throw new Error(name);
      const { container } = render(<TiaProvider>{element(`x.${name}`)}</TiaProvider>);
      const marked = container.querySelector(`[data-tia-id="x.${name}"]`);
      expect(marked).toHaveAttribute('data-tia-component', name);
      expect(container.querySelector('.probe')).not.toBeNull();
      expect(container.querySelector('[style*="margin-top: 7px"]')).not.toBeNull();
    },
  );

  it('keeps a controlled value and updates an uncontrolled one', async () => {
    render(
      <TiaProvider>
        <TiaInput aria-label="controlled" value="fixed" />
        <TiaInput aria-label="free" defaultValue="" />
      </TiaProvider>,
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'controlled' }), 'x');
    await userEvent.type(screen.getByRole('textbox', { name: 'free' }), 'x');
    expect(screen.getByRole('textbox', { name: 'controlled' })).toHaveValue('fixed');
    expect(screen.getByRole('textbox', { name: 'free' })).toHaveValue('x');
  });

  it('toggles a checkbox from the keyboard', async () => {
    render(
      <TiaProvider>
        <TiaCheckbox label="Agree" />
      </TiaProvider>,
    );
    const box = screen.getByRole('checkbox', { name: 'Agree' });
    box.focus();
    await userEvent.keyboard(' ');
    expect(box).toBeChecked();
  });

  it('keeps component state when the language changes', async () => {
    const { rerender } = render(
      <TiaProvider lang="en">
        <TiaInput aria-label="name" />
      </TiaProvider>,
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'name' }), 'kept');
    rerender(
      <TiaProvider lang="vi">
        <TiaInput aria-label="name" />
      </TiaProvider>,
    );
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.getByRole('textbox', { name: 'name' })).toHaveValue('kept');
  });
});

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

describe('no hard-coded text in components', () => {
  const root = join(import.meta.dirname, 'components');
  it.each(sourceFiles(root).map((path) => [path.slice(root.length + 1), path]))(
    '%s',
    (_name, path) => {
      const source = readFileSync(path, 'utf8');
      const jsxText = source.match(/>\s*[A-Za-z][A-Za-z ,.!?']*\s*<\//g) ?? [];
      const literalAttrs = source.match(/\b(title|placeholder|label|aria-label)="[^"]+"/g) ?? [];
      expect([...jsxText, ...literalAttrs]).toEqual([]);
    },
  );
});
