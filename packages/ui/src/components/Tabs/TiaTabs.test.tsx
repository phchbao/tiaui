import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaTabs } from './TiaTabs';

const items = [
  { key: 'a', label: 'General', children: 'General panel' },
  { key: 'b', label: 'History', children: 'History panel' },
];

describe('TiaTabs', () => {
  it('starts on the first tab and switches on click', async () => {
    const onActiveKeyChange = vi.fn();
    render(
      <TiaProvider>
        <TiaTabs items={items} onActiveKeyChange={onActiveKeyChange} />
      </TiaProvider>,
    );
    expect(screen.getByRole('tab', { name: 'General' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(screen.getByRole('tab', { name: 'History' }));
    expect(onActiveKeyChange).toHaveBeenCalledWith('b');
    expect(screen.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true');
  });

  it('stays on the controlled tab', async () => {
    render(
      <TiaProvider>
        <TiaTabs items={items} activeKey="a" />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('tab', { name: 'History' }));
    expect(screen.getByRole('tab', { name: 'General' })).toHaveAttribute('aria-selected', 'true');
  });
});
