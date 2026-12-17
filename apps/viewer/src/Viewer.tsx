import { useState } from 'react';
import { Alert } from 'antd';
import { loadConfig } from '@tiaui/config';
import type { Issue } from '@tiaui/config';
import { catalogFromConfig, ConfiguredApp, LanguageSwitch, screenMessages } from '@tiaui/screens';
import { tiaAllowlists } from '@tiaui/ui';

function InvalidConfigAlert({ errors }: { errors: Issue[] }) {
  const details = errors.map((e) => `${e.path || 'config'}: ${e.message}`).join('; ');
  return (
    <Alert
      type="error"
      showIcon
      // No valid config means no catalog or language yet, so the base English text is shown.
      title={screenMessages['common.message.invalidConfig']?.en}
      description={details}
    />
  );
}

/** Read-only viewer: the six screens with the embedded config, screen and language switch only. */
export function Viewer({ configJson }: { configJson: string }) {
  const result = loadConfig(configJson, { allowlists: tiaAllowlists });
  const [lang, setLang] = useState('en');
  if (!result.ok) return <InvalidConfigAlert errors={result.errors} />;
  const { languages } = catalogFromConfig(result.config);
  const active = languages.includes(lang) ? lang : 'en';
  return (
    <ConfiguredApp
      config={result.config}
      lang={active}
      headerExtra={<LanguageSwitch languages={languages} value={active} onChange={setLang} />}
    />
  );
}
