import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import dayjs from 'dayjs';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaDatePicker } from './TiaDatePicker';

describe('TiaDatePicker', () => {
  it('shows the built-in placeholder in the active language', () => {
    render(
      <TiaProvider lang="vi">
        <TiaDatePicker />
      </TiaProvider>,
    );
    expect(screen.getByPlaceholderText('Chọn ngày')).toBeInTheDocument();
  });

  it('formats a controlled value', () => {
    render(
      <TiaProvider>
        <TiaDatePicker value={dayjs('2026-12-16')} format="DD/MM/YYYY" />
      </TiaProvider>,
    );
    expect(screen.getByDisplayValue('16/12/2026')).toBeInTheDocument();
  });

  it('uses Vietnamese weekday names and a Monday week start', async () => {
    render(
      <TiaProvider lang="vi">
        <TiaDatePicker open defaultValue={dayjs('2026-12-16')} />
      </TiaProvider>,
    );
    await waitFor(() => {
      const heads = [...document.querySelectorAll('.ant-picker-content th')].map(
        (th) => th.textContent,
      );
      expect(heads).toEqual(['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']);
    });
  });
});
