// The server-rendered page must contain the kit's markup, not just build without errors.
import { readFileSync } from 'node:fs';

const html = readFileSync('.next/server/app/index.html', 'utf8');
if (!html.includes('data-tia-id="smoke.save"') || !html.includes('Lưu')) {
  console.error('Next.js page does not contain the rendered TiaButton');
  process.exit(1);
}
console.log('Next.js App Router: kit renders in a server page');
