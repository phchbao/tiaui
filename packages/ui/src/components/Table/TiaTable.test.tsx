import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TiaProvider } from '../../provider/TiaProvider';
import { TiaTable } from './TiaTable';

interface Row {
  id: number;
  name: string;
}

const rows: Row[] = Array.from({ length: 12 }, (_, i) => ({ id: i + 1, name: `Row ${i + 1}` }));
const columns = [{ title: 'Name', dataIndex: 'name', key: 'name' }];

describe('TiaTable', () => {
  it('shows every row and no pagination control when pagination is false', () => {
    render(
      <TiaProvider>
        <TiaTable<Row> rowKey="id" columns={columns} dataSource={rows} pagination={false} />
      </TiaProvider>,
    );
    expect(screen.getByText('Row 12')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('renders the built-in total text in the active language', async () => {
    render(
      <TiaProvider lang="vi">
        <TiaTable<Row> rowKey="id" columns={columns} dataSource={rows} />
      </TiaProvider>,
    );
    expect(await screen.findByText('Tổng 12 dòng')).toBeInTheDocument();
    expect(screen.queryByText('Row 12')).not.toBeInTheDocument();
  });

  it('shows the built-in empty text when there is no data', () => {
    render(
      <TiaProvider>
        <TiaTable<Row> rowKey="id" columns={columns} dataSource={[]} />
      </TiaProvider>,
    );
    expect(screen.getAllByText('No data').length).toBeGreaterThan(0);
  });
});
