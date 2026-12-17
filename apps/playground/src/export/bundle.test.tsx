import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { strFromU8, unzipSync } from 'fflate';
import { loadConfig } from '@tiaui/config';
import type { TiaConfig } from '@tiaui/config';
import {
  catalogFromConfig,
  catalogFromLocaleFiles,
  configJsonFromHtml,
  ConfiguredApp,
} from '@tiaui/screens';
import { tiaAllowlists } from '@tiaui/ui';
import { bundleName, previewFiles, projectFiles, zipBundle } from './bundle';
import { setupText } from './setupText';

const VIEWER =
  '<!doctype html><div id="root"></div><script type="application/json" id="tiaui-config">{"schemaVersion":1}</script>';
const config: TiaConfig = {
  schemaVersion: 1,
  languages: ['en', 'vi', 'ko'],
  global: { tokens: { colorPrimary: '#2f54eb' } },
  messages: {
    'nav.menu.list': { en: 'Purchase </script> orders', vi: 'Đơn mua', ko: '구매 주문' },
  },
};

const unzip = (files: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(unzipSync(zipBundle(files))).map(([path, bytes]) => [path, strFromU8(bytes)]),
  );

describe('export bundles', () => {
  it('preview zip holds exactly index.html, tiaui.config.json and SETUP.txt', () => {
    expect(Object.keys(unzip(previewFiles(VIEWER, config))).sort()).toEqual([
      'SETUP.txt',
      'index.html',
      'tiaui.config.json',
    ]);
  });

  it('project zip adds the template, sample sources and one locale file per language', () => {
    const files = unzip(projectFiles(VIEWER, config));
    for (const path of [
      'index.html',
      'tiaui.config.json',
      'SETUP.txt',
      'package.json',
      'vite.config.ts',
      'src/index.html',
      'src/main.tsx',
      'src/sample/index.ts',
      'src/sample/screens/ListScreen.tsx',
    ]) {
      expect(files[path], path).toBeTruthy();
    }
    expect(Object.keys(files).filter((path) => path.includes('.test.'))).toEqual([]);
    expect(
      Object.keys(files)
        .filter((path) => path.startsWith('locales/'))
        .sort(),
    ).toEqual(['locales/en.json', 'locales/ko.json', 'locales/vi.json']);
    expect(JSON.parse(files['locales/ko.json'] ?? '{}')['nav.menu.list']).toBe('구매 주문');
  });

  it('locale files rebuild the same catalog', () => {
    const files = projectFiles(VIEWER, config);
    const locales = Object.fromEntries(
      ['en', 'vi', 'ko'].map((lang) => [
        lang,
        JSON.parse(files[`locales/${lang}.json`] ?? '{}') as Record<string, string>,
      ]),
    );
    expect(catalogFromLocaleFiles(locales)).toEqual(catalogFromConfig(config));
  });

  it('round-trips the config through the viewer HTML and renders it the same', async () => {
    const html = previewFiles(VIEWER, config)['index.html'] ?? '';
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    const loaded = loadConfig(configJsonFromHtml(html), { allowlists: tiaAllowlists });
    if (!loaded.ok) throw new Error('config did not load');
    expect(loaded.config).toEqual(config);
    render(<ConfiguredApp config={loaded.config} lang="ko" screenId="list" />);
    expect((await screen.findAllByText('구매 주문')).length).toBeGreaterThan(0);
  });

  it('names zips with a local timestamp', () => {
    const at = new Date(2026, 11, 16, 9, 5);
    expect(bundleName('preview', at)).toBe('tiaui-preview-20261216-0905.zip');
    expect(bundleName('project', at)).toBe('tiaui-app-20261216-0905.zip');
  });

  it('SETUP.txt explains Yarn checks for projects, in English then Vietnamese', () => {
    const text = setupText('project');
    expect(text).toContain('yarn -v');
    expect(text).toContain('npm i -g yarn');
    expect(text.indexOf('Double-click index.html')).toBeLessThan(
      text.indexOf('Bấm đúp index.html'),
    );
    expect(setupText('preview')).not.toContain('yarn dev');
  });
});
