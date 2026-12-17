import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaSwitch } from './TiaSwitch';

describe('TiaSwitch', () => {
  it('toggles with Space and exposes its name', async () => {
    const onCheckedChange = vi.fn();
    render(
      <TiaProvider>
        <TiaSwitch aria-label="Active" onCheckedChange={onCheckedChange} />
      </TiaProvider>,
    );
    const toggle = screen.getByRole('switch', { name: 'Active' });
    toggle.focus();
    await userEvent.keyboard(' ');
    expect(toggle).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});
