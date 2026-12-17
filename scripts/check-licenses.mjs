// Fails when anything shipped (runtime deps and peers of the packages, apps and template, and
// their dependencies) is not under MIT, ISC, BSD or Apache-2.0.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ALLOWED = /^(MIT|ISC|BSD-2-Clause|BSD-3-Clause|0BSD|Apache-2\.0)$/;
const ROOTS = [
  'packages/ui',
  'packages/config',
  'apps/screens',
  'apps/playground',
  'apps/viewer',
  'templates/app',
];

function findPackageDir(name, fromDir) {
  for (let dir = fromDir; ; dir = dirname(dir)) {
    const candidate = join(dir, 'node_modules', name);
    if (existsSync(join(candidate, 'package.json'))) return candidate;
    if (dirname(dir) === dir) return undefined;
  }
}

/** `(MIT OR Apache-2.0)` passes when any alternative is allowed; `AND` needs all of them. */
function licenseAllowed(license) {
  const expression = String(license ?? '').replace(/[()]/g, '');
  if (expression.includes(' AND '))
    return expression.split(' AND ').every((part) => ALLOWED.test(part.trim()));
  return expression.split(' OR ').some((part) => ALLOWED.test(part.trim()));
}

const seen = new Map();
const queue = ROOTS.map((dir) => ({ dir, workspace: true }));
while (queue.length > 0) {
  const { dir, workspace } = queue.pop();
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  if (!workspace) seen.set(`${pkg.name}@${pkg.version}`, pkg.license ?? pkg.licenses?.[0]?.type);
  const names = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies });
  for (const name of names) {
    const found = findPackageDir(name, dir);
    if (!found || name.startsWith('@tiaui/')) continue;
    const id = `${name}@${JSON.parse(readFileSync(join(found, 'package.json'), 'utf8')).version}`;
    if (!seen.has(id)) queue.push({ dir: found, workspace: false });
  }
}

const rejected = [...seen].filter(([, license]) => !licenseAllowed(license));
console.log(`${seen.size} packages checked`);
if (rejected.length > 0) {
  console.error(
    rejected.map(([id, license]) => `${id}: ${license ?? 'no license field'}`).join('\n'),
  );
  process.exit(1);
}
