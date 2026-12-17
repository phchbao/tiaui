import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaDrawer } from './TiaDrawer';

describe('TiaDrawer', () => {
  it('closes from its close button', async () => {
    const onOpenChange = vi.fn();
    render(
      <TiaProvider>
        <TiaDrawer title="Details" defaultOpen onOpenChange={onOpenChange}>
          Body
        </TiaDrawer>
      </TiaProvider>,
    );
    expect(await screen.findByText('Body')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
  });
});
