import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaAppShell } from './TiaAppShell';

const items = [
  { key: 'list', label: 'List' },
  { key: 'form', label: 'Form' },
];

describe('TiaAppShell', () => {
  it('renders menu, breadcrumb and content', () => {
    render(
      <TiaProvider>
        <TiaAppShell brand="App" menuItems={items} breadcrumb={['Home', 'List']}>
          <p>page</p>
        </TiaAppShell>
      </TiaProvider>,
    );
    expect(screen.getByText('page')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Form' })).toBeInTheDocument();
  });

  it('reports the selected menu key', async () => {
    const onSelectedKeyChange = vi.fn();
    render(
      <TiaProvider>
        <TiaAppShell menuItems={items} onSelectedKeyChange={onSelectedKeyChange} />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('menuitem', { name: 'Form' }));
    expect(onSelectedKeyChange).toHaveBeenCalledWith('form');
  });

  it('toggles collapse with a labelled button', async () => {
    const onCollapsedChange = vi.fn();
    render(
      <TiaProvider>
        <TiaAppShell menuItems={items} onCollapsedChange={onCollapsedChange} />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Collapse menu' }));
    await waitFor(() => expect(onCollapsedChange).toHaveBeenCalledWith(true));
    expect(screen.getByRole('button', { name: 'Expand menu' })).toBeInTheDocument();
  });
});
