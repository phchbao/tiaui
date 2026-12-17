import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaSelect } from './TiaSelect';

const options = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
];

describe('TiaSelect', () => {
  it('uses the built-in placeholder in the active language', () => {
    render(
      <TiaProvider lang="vi">
        <TiaSelect options={options} />
      </TiaProvider>,
    );
    expect(screen.getByText('Chọn')).toBeInTheDocument();
  });

  it('reports the picked option', async () => {
    const onValueChange = vi.fn();
    render(
      <TiaProvider>
        <TiaSelect options={options} onValueChange={onValueChange} open />
      </TiaProvider>,
    );
    fireEvent.click(await screen.findByTitle('Beta'));
    expect(onValueChange).toHaveBeenCalledWith('b');
  });
});
