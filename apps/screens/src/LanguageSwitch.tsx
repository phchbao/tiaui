import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@tiaui/config';

export interface LanguageSwitchProps {
  languages: readonly string[];
  value: string;
  onChange: (lang: string) => void;
}

/** Header language picker for the viewer and the exported app; rendered inside the configured providers. */
export function LanguageSwitch({ languages, value, onChange }: LanguageSwitchProps) {
  const { t } = useTranslation();
  return (
    <Select
      aria-label={t('common.field.language')}
      value={value}
      onChange={onChange}
      options={languages.map((code) => ({ value: code, label: SUPPORTED_LANGUAGES[code] ?? code }))}
      style={{ width: 160 }}
    />
  );
}
