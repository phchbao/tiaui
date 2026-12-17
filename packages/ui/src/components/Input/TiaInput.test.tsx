import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaInput } from './TiaInput';

describe('TiaInput', () => {
  it('keeps its own state when uncontrolled', async () => {
    const onValueChange = vi.fn();
    render(
      <TiaProvider>
        <TiaInput aria-label="name" defaultValue="a" onValueChange={onValueChange} />
      </TiaProvider>,
    );
    await userEvent.type(screen.getByLabelText('name'), 'b');
    expect(screen.getByLabelText('name')).toHaveValue('ab');
    expect(onValueChange).toHaveBeenLastCalledWith('ab');
  });

  it('follows its value prop when controlled', async () => {
    render(
      <TiaProvider>
        <TiaInput aria-label="name" value="a" />
      </TiaProvider>,
    );
    await userEvent.type(screen.getByLabelText('name'), 'b');
    expect(screen.getByLabelText('name')).toHaveValue('a');
  });

  it('masks secret input', () => {
    render(
      <TiaProvider>
        <TiaInput aria-label="password" secret />
      </TiaProvider>,
    );
    expect(screen.getByLabelText('password')).toHaveAttribute('type', 'password');
  });
});
