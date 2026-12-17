import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { TiaConfig } from '@tiaui/config';
import { catalogFromConfig } from '@tiaui/screens';
import { ConfigHarness } from '../testHarness';
import { CustomizePanel } from './CustomizePanel';
import type { PanelTab } from './CustomizePanel';
import type { SelectedInstance } from './InstanceEditor';

function renderPanel(tab: PanelTab, selected: SelectedInstance | null = null) {
  const latest = { current: { schemaVersion: 1 } as TiaConfig };
  render(
    <ConfigHarness initial={{ schemaVersion: 1 }} latestRef={latest}>
      {(config, update) => (
        <CustomizePanel
          config={config}
          catalog={catalogFromConfig(config)}
          update={update}
          page={{ kind: 'screen', id: 'list' }}
          selected={selected}
          tab={tab}
          onTabChange={() => undefined}
        />
      )}
    </ConfigHarness>,
  );
  return latest;
}

describe('CustomizePanel', () => {
  it('sets a global token and resets it back out of the config', async () => {
    const latest = renderPanel('global');
    const input = screen.getAllByRole('spinbutton', { name: 'Font size' })[0];
    if (!input) throw new Error('no fontSize field');
    await userEvent.type(input, '16');
    await userEvent.tab();
    expect(latest.current.global?.tokens?.fontSize).toBe(16);
    await userEvent.click(
      screen.getAllByRole('button', { name: 'Reset fontSize' })[0] as HTMLElement,
    );
    expect(latest.current).toEqual({ schemaVersion: 1 });
  });

  it('shows only the selected instance’s allowlisted props', () => {
    renderPanel('selected', { tiaId: 'list.export', component: 'Button' });
    const panel = screen.getByRole('tabpanel');
    expect(within(panel).getByText('list.export')).toBeInTheDocument();
    expect(within(panel).getByText('TiaButton')).toBeInTheDocument();
    expect(within(panel).getByText('variant')).toBeInTheDocument();
    expect(within(panel).getByText('label')).toBeInTheDocument();
    expect(within(panel).queryByText('colorPrimary')).not.toBeInTheDocument();
  });

  it('creates a key only with en and vi, then uses it for the label', async () => {
    const latest = renderPanel('selected', { tiaId: 'list.export', component: 'Button' });
    await userEvent.click(screen.getByRole('button', { name: 'New key' }));
    const dialog = await screen.findByRole('dialog');
    await userEvent.type(
      within(dialog).getByRole('textbox', { name: 'Key' }),
      'order.action.approve',
    );
    await userEvent.type(within(dialog).getByRole('textbox', { name: 'Value (en)' }), 'Approve');
    const create = within(dialog).getByRole('button', { name: 'Create' });
    expect(create).toBeDisabled();
    await userEvent.type(within(dialog).getByRole('textbox', { name: 'Value (vi)' }), 'Duyệt');
    await userEvent.click(create);
    expect(latest.current.messages?.['order.action.approve']).toEqual({
      en: 'Approve',
      vi: 'Duyệt',
    });
    expect(latest.current.instances?.['list.export']).toEqual({
      component: 'Button',
      props: { label: 'order.action.approve' },
    });
  });
});
