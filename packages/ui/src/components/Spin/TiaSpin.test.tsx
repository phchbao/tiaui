import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaSpin } from './TiaSpin';

describe('TiaSpin', () => {
  it('shows the built-in loading text around content', async () => {
    render(
      <TiaProvider lang="vi">
        <TiaSpin tiaId="orders.loading">
          <p>Content</p>
        </TiaSpin>
      </TiaProvider>,
    );
    expect(await screen.findByText('Đang tải')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('marks the instance', () => {
    const { container } = render(
      <TiaProvider>
        <TiaSpin tiaId="page.loading" />
      </TiaProvider>,
    );
    expect(container.querySelector('[data-tia-id="page.loading"]')).not.toBeNull();
  });
});
