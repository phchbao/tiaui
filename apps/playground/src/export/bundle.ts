import { strToU8, zipSync } from 'fflate';
import type { TiaConfig } from '@tiaui/config';
import { catalogFromConfig, embedConfigInHtml, localeFilesFromCatalog } from '@tiaui/screens';
import { setupText } from './setupText';
import type { ExportKind } from './setupText';

export type BundleFiles = Record<string, string>;

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

// Template and sample-screen sources are bundled as text at build time, so export works offline.
const templateSources = import.meta.glob<string>(
  [
    '../../../../templates/app/{package.json,vite.config.ts,tsconfig.json}',
    '../../../../templates/app/src/{index.html,main.tsx}',
  ],
  { query: '?raw', import: 'default', eager: true },
);
const screenSources = import.meta.glob<string>(
  ['../../../screens/src/**/*.{ts,tsx}', '!**/*.test.*'],
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
);

function rebase(sources: Record<string, string>, from: string, to: string): BundleFiles {
  return Object.fromEntries(
    Object.entries(sources).map(([path, text]) => [
      to + path.slice(path.indexOf(from) + from.length),
      text,
    ]),
  );
}

export function previewFiles(viewerHtml: string, config: TiaConfig): BundleFiles {
  return {
    'index.html': embedConfigInHtml(viewerHtml, config),
    'tiaui.config.json': json(config),
    'SETUP.txt': setupText('preview'),
  };
}

/** Preview + template + sample screens as `src/sample/` + one `locales/<lang>.json` per language. */
export function projectFiles(viewerHtml: string, config: TiaConfig): BundleFiles {
  const locales = localeFilesFromCatalog(catalogFromConfig(config));
  return {
    ...previewFiles(viewerHtml, config),
    'SETUP.txt': setupText('project'),
    ...rebase(templateSources, 'templates/app/', ''),
    ...rebase(screenSources, 'screens/src/', 'src/sample/'),
    ...Object.fromEntries(
      Object.entries(locales).map(([lang, file]) => [`locales/${lang}.json`, json(file)]),
    ),
  };
}

export const zipBundle = (files: BundleFiles): Uint8Array =>
  zipSync(Object.fromEntries(Object.entries(files).map(([path, text]) => [path, strToU8(text)])));

const pad = (n: number) => String(n).padStart(2, '0');

/** `tiaui-preview-20261216-0930.zip` / `tiaui-app-20261216-0930.zip` (local time). */
export function bundleName(kind: ExportKind, now: Date): string {
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  return `tiaui-${kind === 'project' ? 'app' : 'preview'}-${stamp}.zip`;
}
