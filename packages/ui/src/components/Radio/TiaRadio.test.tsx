import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaRadio } from './TiaRadio';

const options = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
];

describe('TiaRadio', () => {
  it('reports the chosen option', async () => {
    const onValueChange = vi.fn();
    render(
      <TiaProvider>
        <TiaRadio options={options} defaultValue="a" onValueChange={onValueChange} />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Beta' }));
    expect(onValueChange).toHaveBeenCalledWith('b');
    expect(screen.getByRole('radio', { name: 'Beta' })).toBeChecked();
  });
});
