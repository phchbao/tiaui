import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaInput } from '../Input/TiaInput';
import { TiaSearchBar } from './TiaSearchBar';

describe('TiaSearchBar', () => {
  it('searches on Enter in a field', async () => {
    const onSearch = vi.fn();
    render(
      <TiaProvider>
        <TiaSearchBar onSearch={onSearch}>
          <TiaInput aria-label="Keyword" />
        </TiaSearchBar>
      </TiaProvider>,
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'Keyword' }), 'abc{Enter}');
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('shows the reset button only when onReset is given', async () => {
    const onReset = vi.fn();
    const { rerender } = render(
      <TiaProvider>
        <TiaSearchBar onSearch={vi.fn()} />
      </TiaProvider>,
    );
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /reset/i })).not.toBeInTheDocument();
    rerender(
      <TiaProvider>
        <TiaSearchBar onSearch={vi.fn()} onReset={onReset} />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
