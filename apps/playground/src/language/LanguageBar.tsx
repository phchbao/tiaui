import { Flex, Select, Tag, Typography } from 'antd';
import {
  canRemoveLanguage,
  cannotAddLanguage,
  MAX_LANGUAGES,
  SUPPORTED_LANGUAGES,
} from '@tiaui/config';
import type { LanguageCode } from '@tiaui/config';
import { useUiText } from '../i18n';

export interface LanguageBarProps {
  languages: LanguageCode[];
  onChange: (languages: LanguageCode[]) => void;
}

interface LanguageTagProps extends LanguageBarProps {
  lang: LanguageCode;
}

/** An active language; closable unless it must stay. */
function LanguageTag({ lang, languages, onChange }: LanguageTagProps) {
  const removable = canRemoveLanguage(languages, lang);
  return (
    <Tag
      closable={removable}
      closeIcon={removable ? undefined : false}
      onClose={() => onChange(languages.filter((l) => l !== lang))}
    >
      {lang} · {SUPPORTED_LANGUAGES[lang]}
    </Tag>
  );
}

function AddLanguageSelect({ languages, onChange }: LanguageBarProps) {
  const t = useUiText();
  const full = languages.length >= MAX_LANGUAGES;
  const addable = Object.keys(SUPPORTED_LANGUAGES).filter(
    (lang) => !cannotAddLanguage(languages, lang),
  );
  return (
    <Select
      aria-label={t('lang.add')}
      placeholder={t('lang.add')}
      disabled={full}
      value={null}
      options={addable.map((lang) => ({
        value: lang,
        label: `${lang} · ${SUPPORTED_LANGUAGES[lang]}`,
      }))}
      onChange={(lang: string) => onChange([...languages, lang])}
      style={{ width: 200 }}
    />
  );
}

/** Active languages: `en` is fixed, at least 2 and at most 4. */
export function LanguageBar({ languages, onChange }: LanguageBarProps) {
  const t = useUiText();
  const full = languages.length >= MAX_LANGUAGES;
  return (
    <Flex gap="small" align="center" wrap>
      {languages.map((lang) => (
        <LanguageTag key={lang} lang={lang} languages={languages} onChange={onChange} />
      ))}
      <AddLanguageSelect languages={languages} onChange={onChange} />
      {full && (
        <Typography.Text type="secondary">
          {t('lang.limit', { max: MAX_LANGUAGES })}
        </Typography.Text>
      )}
    </Flex>
  );
}
