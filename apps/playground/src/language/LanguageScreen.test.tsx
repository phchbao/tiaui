import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { TiaConfig } from '@tiaui/config';
import { ConfigHarness } from '../testHarness';
import { LanguageScreen } from './LanguageScreen';

function renderScreen(initial: TiaConfig) {
  const latest = { current: initial };
  render(
    <ConfigHarness initial={initial} latestRef={latest}>
      {(config, update) => <LanguageScreen config={config} update={update} onJump={vi.fn()} />}
    </ConfigHarness>,
  );
  return latest;
}

const rowOf = (key: string) => {
  const row = screen.getByText(key).closest('tr');
  if (!row) throw new Error(`no row for ${key}`);
  return row;
};

describe('LanguageScreen', () => {
  it('filters to missing translations and marks the missing cell', async () => {
    renderScreen({
      schemaVersion: 1,
      messages: { 'order.action.approve': { en: 'Approve', vi: '' } },
    });
    await userEvent.click(screen.getByText(/Missing translation/));
    expect(screen.getAllByRole('row')).toHaveLength(2);
    const cell = within(rowOf('order.action.approve')).getByRole('textbox', {
      name: 'order.action.approve (vi)',
    });
    expect(
      cell.closest('.ant-input-status-error, .ant-input-affix-wrapper-status-error') ?? cell,
    ).toHaveClass(/status-error/);
  });

  it('lists keys with the same English text together', async () => {
    renderScreen({
      schemaVersion: 1,
      messages: { 'order.action.keep': { en: 'Save', vi: 'Giữ' } },
    });
    await userEvent.click(screen.getByText('Duplicate meaning'));
    expect(screen.getByText('common.action.save')).toBeInTheDocument();
    expect(screen.getByText('order.action.keep')).toBeInTheDocument();
  });

  it('protects en and built-in keys, and deletes an unused key', async () => {
    const latest = renderScreen({
      schemaVersion: 1,
      messages: { 'order.action.approve': { en: 'Approve', vi: 'Duyệt' } },
    });
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search keys' }), 'tia.modal.ok');
    expect(
      within(rowOf('tia.modal.ok')).queryByRole('button', { name: /Delete/ }),
    ).not.toBeInTheDocument();
    await userEvent.clear(screen.getByRole('searchbox', { name: 'Search keys' }));
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search keys' }), 'approve');
    await userEvent.click(screen.getByRole('button', { name: 'Delete order.action.approve' }));
    expect(latest.current.messages).toBeUndefined();
  });

  it('disables adding a fifth language', () => {
    renderScreen({ schemaVersion: 1, languages: ['en', 'vi', 'ko', 'ja'] });
    expect(screen.getByText(/Up to 4 languages/)).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Add language' })).toBeDisabled();
  });

  it('stores only edits that differ from the base text', async () => {
    const latest = renderScreen({ schemaVersion: 1 });
    await userEvent.type(
      screen.getByRole('searchbox', { name: 'Search keys' }),
      'common.action.save',
    );
    const vi = within(rowOf('common.action.save')).getByRole('textbox', {
      name: 'common.action.save (vi)',
    });
    await userEvent.clear(vi);
    await userEvent.type(vi, 'Lưu lại{Enter}');
    expect(latest.current.messages).toEqual({ 'common.action.save': { vi: 'Lưu lại' } });
    await userEvent.clear(vi);
    await userEvent.type(vi, 'Lưu{Enter}');
    expect(latest.current.messages).toBeUndefined();
  });
});
