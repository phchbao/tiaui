import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { loadConfig } from '@tiaui/config';
import { tiaAllowlists } from '@tiaui/ui';
import '@tiaui/ui/styles.css';
import { catalogFromConfig, catalogFromLocaleFiles, ConfiguredApp, LanguageSwitch } from './sample';
import configFile from '../tiaui.config.json';

// Texts come from locales/<lang>.json (edit them or connect a translation platform);
// theme and component settings come from tiaui.config.json.
const localeFiles = import.meta.glob<Record<string, string>>('../locales/*.json', {
  eager: true,
  import: 'default',
});
const files = Object.fromEntries(
  Object.entries(localeFiles).map(([path, file]) => [
    path.replace(/^.*\/(\w+)\.json$/, '$1'),
    file,
  ]),
);

const loaded = loadConfig(configFile, { allowlists: tiaAllowlists });
if (!loaded.ok)
  throw new Error(
    `tiaui.config.json: ${loaded.errors.map((e) => `${e.path} ${e.message}`).join('; ')}`,
  );
const config = loaded.config;
const catalog =
  Object.keys(files).length > 0 ? catalogFromLocaleFiles(files) : catalogFromConfig(config);

function Main() {
  const [lang, setLang] = useState('en');
  return (
    <ConfiguredApp
      config={config}
      catalog={catalog}
      lang={lang}
      headerExtra={<LanguageSwitch languages={catalog.languages} value={lang} onChange={setLang} />}
    />
  );
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Main />
    </StrictMode>,
  );
}
