import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Viewer } from './Viewer';

describe('Viewer', () => {
  it('renders the embedded config read-only and switches language', async () => {
    const config = {
      schemaVersion: 1,
      messages: { 'nav.menu.list': { en: 'Purchase orders', vi: 'Đơn mua' } },
    };
    render(<Viewer configJson={JSON.stringify(config)} />);
    expect(screen.getByText('Purchase orders')).toBeInTheDocument();
    expect(screen.queryByText(/Reset all|Export|Pick a component/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('combobox', { name: 'Language' }));
    await userEvent.click(await screen.findByText('Tiếng Việt'));
    expect(await screen.findByText('Đơn mua')).toBeInTheDocument();
  });

  it('explains an invalid config instead of rendering', () => {
    render(<Viewer configJson='{"schemaVersion": 99}' />);
    expect(screen.getByText(/not valid/)).toBeInTheDocument();
  });
});
