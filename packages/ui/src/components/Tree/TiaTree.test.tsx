import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaTree } from './TiaTree';

const treeData = [{ key: 'root', title: 'Warehouse', children: [{ key: 'a1', title: 'Area 1' }] }];

describe('TiaTree', () => {
  it('selects a single node by key', async () => {
    const onSelectedKeyChange = vi.fn();
    render(
      <TiaProvider>
        <TiaTree treeData={treeData} defaultExpandAll onSelectedKeyChange={onSelectedKeyChange} />
      </TiaProvider>,
    );
    await userEvent.click(screen.getByText('Area 1'));
    expect(onSelectedKeyChange).toHaveBeenCalledWith('a1');
    await userEvent.click(screen.getByText('Area 1'));
    expect(onSelectedKeyChange).toHaveBeenLastCalledWith(null);
  });
});
