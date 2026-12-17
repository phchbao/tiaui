import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { normalizePercent, TiaProgress } from './TiaProgress';

describe('TiaProgress', () => {
  it('clamps and parses percentages', () => {
    expect(normalizePercent(140)).toBe(100);
    expect(normalizePercent(-5)).toBe(0);
    expect(normalizePercent('42.5')).toBe(42.5);
    expect(normalizePercent('abc')).toBeNull();
    expect(normalizePercent(undefined)).toBeNull();
  });

  it('shows an em dash for an invalid value', () => {
    render(
      <TiaProvider>
        <TiaProgress percent="n/a" tiaId="job.progress" />
      </TiaProvider>,
    );
    expect(screen.getByText('—')).toHaveAttribute('data-tia-id', 'job.progress');
  });

  it('renders a clamped bar', () => {
    render(
      <TiaProvider>
        <TiaProgress percent={150} />
      </TiaProvider>,
    );
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });
});
