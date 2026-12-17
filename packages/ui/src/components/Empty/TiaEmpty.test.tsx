import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaEmpty } from './TiaEmpty';

describe('TiaEmpty', () => {
  it('uses the built-in description in the active language', async () => {
    render(
      <TiaProvider lang="vi">
        <TiaEmpty tiaId="orders.empty" />
      </TiaProvider>,
    );
    const empty = await screen.findByText('Không có dữ liệu');
    expect(empty.closest('[data-tia-id="orders.empty"]')).not.toBeNull();
  });
});
