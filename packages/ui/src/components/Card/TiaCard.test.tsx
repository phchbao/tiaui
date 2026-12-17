import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaCard } from './TiaCard';

describe('TiaCard', () => {
  it('renders title and content', () => {
    render(
      <TiaProvider>
        <TiaCard title="Orders">body</TiaCard>
      </TiaProvider>,
    );
    expect(screen.getByText('Orders')).toBeInTheDocument();
    expect(screen.getByText('body')).toBeInTheDocument();
  });

  it('applies semantic classNames to the header', () => {
    const { container } = render(
      <TiaProvider>
        <TiaCard title="Orders" classNames={{ header: 'h' }} />
      </TiaProvider>,
    );
    expect(container.querySelector('.ant-card-head')).toHaveClass('h');
  });
});
