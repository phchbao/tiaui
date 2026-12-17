import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import dayjs from 'dayjs';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaRangePicker } from './TiaRangePicker';

describe('TiaRangePicker', () => {
  it('shows start and end placeholders', () => {
    render(
      <TiaProvider>
        <TiaRangePicker />
      </TiaProvider>,
    );
    expect(screen.getByPlaceholderText('Start date')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('End date')).toBeInTheDocument();
  });

  it('shows a controlled range', () => {
    render(
      <TiaProvider>
        <TiaRangePicker value={[dayjs('2026-01-01'), dayjs('2026-01-31')]} />
      </TiaProvider>,
    );
    expect(screen.getByDisplayValue('2026-01-01')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2026-01-31')).toBeInTheDocument();
  });
});
