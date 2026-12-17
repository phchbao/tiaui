import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { useTiaToast } from './useTiaToast';

function SaveButton() {
  const toast = useTiaToast();
  return <button onClick={() => toast.success('Saved')}>Save</button>;
}

describe('useTiaToast', () => {
  it('shows a message', async () => {
    render(
      <TiaProvider>
        <SaveButton />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Saved')).toBeInTheDocument();
  });
});
