import { useEffect } from 'react';
import { DownloadOutlined } from '@ant-design/icons';
import { App, Button, Dropdown } from 'antd';
import type { TiaConfig } from '@tiaui/config';
import { bundleName, previewFiles, projectFiles, zipBundle } from './bundle';
import { useUiText } from '../i18n';
import { saveZip } from './saveZip';
import type { ExportKind } from './setupText';

const VIEWER_URL = './viewer/index.html';
let viewerHtml: Promise<string> | undefined;

/** Fetched once and kept, so export still works if the network drops later. */
function loadViewerHtml(): Promise<string> {
  viewerHtml ??= fetch(VIEWER_URL).then((response) => {
    if (!response.ok)
      throw new Error(
        `Viewer not found (${response.status}). Build it with: yarn workspace @tiaui/viewer build`,
      );
    return response.text();
  });
  viewerHtml.catch(() => (viewerHtml = undefined));
  return viewerHtml;
}

/** Preloads the viewer; the returned function zips and saves one export kind, then reports. */
function useExport(config: TiaConfig) {
  const { message } = App.useApp();
  const t = useUiText();
  useEffect(() => {
    loadViewerHtml().catch(() => undefined);
  }, []);
  return async (kind: ExportKind) => {
    try {
      const html = await loadViewerHtml();
      const files = kind === 'project' ? projectFiles(html, config) : previewFiles(html, config);
      const result = await saveZip(zipBundle(files), bundleName(kind, new Date()));
      if (result !== 'cancelled') void message.success(t('export.ready'));
    } catch (error) {
      void message.error(error instanceof Error ? error.message : t('export.failed'));
    }
  };
}

/** Export menu: Preview (for BA/design) or Project (for developers), zipped in the browser. */
export function ExportButton({ config }: { config: TiaConfig }) {
  const t = useUiText();
  const run = useExport(config);
  return (
    <Dropdown
      menu={{
        items: [
          { key: 'preview', label: t('export.preview') },
          { key: 'project', label: t('export.project') },
        ],
        onClick: ({ key }) => void run(key as ExportKind),
      }}
    >
      <Button type="primary" icon={<DownloadOutlined />}>
        {t('export.button')}
      </Button>
    </Dropdown>
  );
}
