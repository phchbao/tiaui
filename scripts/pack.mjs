// Packs the publishable packages into .pack/<name>.tgz (what npm would publish).
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

export const PACKAGES = [
  { dir: 'packages/config', file: 'tiaui-config.tgz' },
  { dir: 'packages/ui', file: 'tiaui-ui.tgz' },
];

const root = process.cwd();
mkdirSync(join(root, '.pack'), { recursive: true });
for (const { dir, file } of PACKAGES) {
  execFileSync('yarn', ['pack', '--filename', join(root, '.pack', file)], {
    cwd: join(root, dir),
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
}
