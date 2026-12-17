import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaTag } from './TiaTag';

describe('TiaTag', () => {
  it('maps status to a color and prefers label over children', () => {
    render(
      <TiaProvider>
        <TiaTag status="success" label="Approved" tiaId="order.status">
          ignored
        </TiaTag>
      </TiaProvider>,
    );
    const tag = screen.getByText('Approved').closest('[data-tia-component="Tag"]');
    expect(tag).toHaveAttribute('data-tia-id', 'order.status');
    expect(tag?.className).toContain('success');
    expect(screen.queryByText('ignored')).not.toBeInTheDocument();
  });
});
