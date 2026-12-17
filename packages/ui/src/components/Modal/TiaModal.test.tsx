import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaModal } from './TiaModal';

describe('TiaModal', () => {
  it('uses built-in button texts and closes on Escape', async () => {
    const onOpenChange = vi.fn();
    render(
      <TiaProvider lang="vi">
        <TiaModal tiaId="order.edit" title="Edit" defaultOpen onOpenChange={onOpenChange}>
          Body
        </TiaModal>
      </TiaProvider>,
    );
    const dialog = await screen.findByRole('dialog');
    expect(document.querySelector('[data-tia-id="order.edit"]')).not.toBeNull();
    expect(await screen.findByRole('button', { name: 'Đồng ý' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hủy' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Đóng' })).toBeInTheDocument();
    dialog.focus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
  });
});
