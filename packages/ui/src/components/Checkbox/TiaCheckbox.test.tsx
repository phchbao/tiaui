import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaCheckbox } from './TiaCheckbox';

describe('TiaCheckbox', () => {
  it('toggles with the keyboard and reports the new state', async () => {
    const onCheckedChange = vi.fn();
    render(
      <TiaProvider>
        <TiaCheckbox label="Remember me" onCheckedChange={onCheckedChange} />
      </TiaProvider>,
    );
    const box = screen.getByRole('checkbox', { name: 'Remember me' });
    box.focus();
    await userEvent.keyboard(' ');
    expect(box).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('stays as controlled', async () => {
    render(
      <TiaProvider>
        <TiaCheckbox label="Agree" checked={false} />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('checkbox', { name: 'Agree' }));
    expect(screen.getByRole('checkbox', { name: 'Agree' })).not.toBeChecked();
  });
});
