import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaConfirmModal } from './TiaConfirmModal';

describe('TiaConfirmModal', () => {
  it('confirms, then closes', async () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <TiaProvider>
        <TiaConfirmModal open onOpenChange={onOpenChange} onConfirm={onConfirm} tone="danger">
          Delete 3 rows?
        </TiaConfirmModal>
      </TiaProvider>,
    );
    expect(await screen.findByText('Are you sure?')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
  });
});
