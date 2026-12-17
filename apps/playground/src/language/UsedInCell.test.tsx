import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Place } from '@tiaui/config';
import { UsedInCell } from './UsedInCell';

const places: Place[] = Array.from({ length: 12 }, (_, i) => ({
  screenId: i < 6 ? 'list' : 'detail',
  component: 'Button',
  tiaId: `x.button${i}`,
}));

describe('UsedInCell', () => {
  it('shows 2 places inline and the rest behind +N, grouped and jumpable', async () => {
    const onJump = vi.fn();
    render(<UsedInCell usedIn={{ places, all: [] }} onJump={onJump} />);
    expect(screen.getAllByRole('button', { name: 'Order list › TiaButton' })).toHaveLength(2);
    await userEvent.click(screen.getByRole('button', { name: '+10' }));
    const list = await screen.findByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(12);
    expect(within(list).getByText('Order detail')).toBeInTheDocument();
    await userEvent.click(
      within(list).getAllByRole('button', { name: 'Order detail › TiaButton' })[0] as HTMLElement,
    );
    expect(onJump).toHaveBeenCalledWith(places[6]);
  });

  it('summarizes keys used by every instance and marks unused keys', () => {
    const { rerender } = render(
      <UsedInCell
        usedIn={{ places: [], all: [{ component: 'Table', count: 2 }] }}
        onJump={vi.fn()}
      />,
    );
    expect(screen.getByText('All TiaTable (2)')).toBeInTheDocument();
    rerender(<UsedInCell usedIn={{ places: [], all: [] }} onJump={vi.fn()} />);
    expect(screen.getByText('not used')).toBeInTheDocument();
  });
});
