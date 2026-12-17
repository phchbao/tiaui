// Unpacks each packed package and checks that every `exports` target exists and that the
// ESM and CJS entries import in plain Node (no DOM): importing the kit has no side effects.
// Run after `yarn build && node scripts/pack.mjs`.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
// Inside node_modules so the unpacked packages resolve their peers from the repo.
const work = join(root, 'node_modules', '.cache', 'check-exports');
const problems = [];

function targetsOf(exportsField) {
  if (typeof exportsField === 'string') return [exportsField];
  return Object.values(exportsField ?? {}).flatMap(targetsOf);
}

function unpack(file) {
  const dir = join(work, file.replace('.tgz', ''));
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  // Relative path: some tar builds read `C:` in an absolute Windows path as a remote host.
  execFileSync('tar', ['-xzf', relative(dir, join(root, '.pack', file))], { cwd: dir });
  return join(dir, 'package');
}

// Imports the ESM and CJS entries, checks that they agree, and returns the ESM exports.
async function checkEntries(pkg, pkgDir) {
  const esm = pkg.exports['.'].import.default;
  const cjs = pkg.exports['.'].require.default;
  const fromEsm = await import(pathToFileURL(join(pkgDir, esm)).href);
  const fromCjs = createRequire(join(pkgDir, 'package.json'))(join(pkgDir, cjs));
  if (Object.keys(fromEsm).join() !== Object.keys(fromCjs).join()) {
    problems.push(`${pkg.name}: ESM and CJS export different names`);
  }
  if (fromEsm.loadLocale) {
    const vi = await fromEsm.loadLocale('vi');
    if (vi.locale !== 'vi')
      problems.push(`${pkg.name}: loadLocale('vi') did not return the vi locale`);
  }
  return fromEsm;
}

async function checkPackage(file) {
  const pkgDir = unpack(file);
  const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
  for (const target of targetsOf(pkg.exports)) {
    if (!existsSync(join(pkgDir, target))) problems.push(`${pkg.name}: missing ${target}`);
  }
  const fromEsm = await checkEntries(pkg, pkgDir);
  console.log(
    `${pkg.name}: ${targetsOf(pkg.exports).length} export targets, ${Object.keys(fromEsm).length} names`,
  );
}

for (const file of ['tiaui-config.tgz', 'tiaui-ui.tgz']) await checkPackage(file);
if (typeof globalThis.document !== 'undefined')
  problems.push('an import created a global document');
if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
