import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaButton } from './TiaButton';

describe('TiaButton', () => {
  it('renders label over children and the danger variant', () => {
    render(
      <TiaProvider>
        <TiaButton variant="danger" label="Delete">
          ignored
        </TiaButton>
      </TiaProvider>,
    );
    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveClass('ant-btn-dangerous');
  });

  it('runs onClick from Enter and Space', async () => {
    const onClick = vi.fn();
    render(
      <TiaProvider>
        <TiaButton label="Save" onClick={onClick} />
      </TiaProvider>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    button.focus();
    expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('names an icon-only button through aria-label', () => {
    render(
      <TiaProvider>
        <TiaButton aria-label="Settings" icon={<span>*</span>} />
      </TiaProvider>,
    );
    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument();
  });
});
