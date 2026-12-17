import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaNumber } from './TiaNumber';

describe('TiaNumber', () => {
  it('reports numbers and clears to null', () => {
    const onValueChange = vi.fn();
    render(
      <TiaProvider>
        <TiaNumber aria-label="qty" onValueChange={onValueChange} />
      </TiaProvider>,
    );
    const field = screen.getByLabelText('qty');
    fireEvent.change(field, { target: { value: '12' } });
    expect(onValueChange).toHaveBeenLastCalledWith(12);
    fireEvent.change(field, { target: { value: '' } });
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });

  it('shows a controlled value', () => {
    render(
      <TiaProvider>
        <TiaNumber aria-label="qty" value={7} />
      </TiaProvider>,
    );
    expect(screen.getByLabelText('qty')).toHaveValue('7');
  });
});
