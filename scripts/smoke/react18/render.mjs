// Renders kit components with React 18 (server render, plain Node ESM).
import { createElement as h, version } from 'react';
import { renderToString } from 'react-dom/server';
import { TiaButton, TiaProvider, TiaTable } from '@tiaui/ui';

const html = renderToString(
  h(
    TiaProvider,
    { lang: 'vi' },
    h(TiaButton, { tiaId: 'smoke.save', label: 'Lưu' }),
    h(TiaTable, {
      rowKey: 'id',
      columns: [{ title: 'Name', dataIndex: 'name' }],
      dataSource: [{ id: 1, name: 'A' }],
    }),
  ),
);
if (
  !version.startsWith('18.') ||
  !html.includes('data-tia-id="smoke.save"') ||
  !html.includes('Lưu')
) {
  console.error(`React ${version}\n${html.slice(0, 800)}`);
  process.exit(1);
}
console.log(`React ${version}: kit renders`);
