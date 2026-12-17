import type { TiaConfig } from '@tiaui/config';

/** The viewer reads its config from `<script type="application/json" id="tiaui-config">`. */
export const CONFIG_SCRIPT_ID = 'tiaui-config';

const CONFIG_SCRIPT = /(<script type="application\/json" id="tiaui-config">)([\s\S]*?)(<\/script>)/;

/** Writes `config` into the viewer HTML; `<` is escaped so the JSON cannot close the script tag. */
export function embedConfigInHtml(html: string, config: TiaConfig): string {
  if (!CONFIG_SCRIPT.test(html)) throw new Error('Viewer HTML has no tiaui-config script');
  const json = JSON.stringify(config).replace(/</g, '\\u003c');
  return html.replace(
    CONFIG_SCRIPT,
    (_match, open: string, _old: string, close: string) => open + json + close,
  );
}

/** The embedded config JSON text, or `undefined` when the HTML has none. */
export const configJsonFromHtml = (html: string): string | undefined =>
  CONFIG_SCRIPT.exec(html)?.[2];
