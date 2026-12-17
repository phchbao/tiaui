import { GlobalOutlined } from '@ant-design/icons';
import {
  Button,
  Flex,
  Layout,
  Popconfirm,
  Segmented,
  Select,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { SUPPORTED_LANGUAGES } from '@tiaui/config';
import { ExportButton } from './export/ExportButton';
import { useUiText } from './i18n';
import type { Mode, PlaygroundProps } from './usePlayground';

const LANGUAGE_OPTIONS = Object.entries(SUPPORTED_LANGUAGES).map(([code, name]) => ({
  value: code,
  label: `${code} · ${name}`,
}));

/** The demo language; also switches the interface text. */
function LanguageSelect({ pg }: PlaygroundProps) {
  const t = useUiText();
  return (
    <Select
      aria-label={t('header.language')}
      prefix={<GlobalOutlined />}
      value={pg.lang}
      onChange={pg.switchLanguage}
      options={LANGUAGE_OPTIONS}
      style={{ width: 200 }}
    />
  );
}

/** Shown when the demo catalog has no text in the chosen language. */
function DemoFallbackTag({ pg }: PlaygroundProps) {
  const t = useUiText();
  if (pg.catalog.languages.includes(pg.lang)) return null;
  return (
    <Tooltip title={t('header.demoFallbackHint', { lang: pg.lang })}>
      <Tag color="warning" tabIndex={0}>
        {t('header.demoInEnglish')}
      </Tag>
    </Tooltip>
  );
}

function HeaderActions({ pg }: PlaygroundProps) {
  const t = useUiText();
  return (
    <Flex gap="small" align="center" className="pg-header__actions">
      <Typography.Text type="secondary">{t('header.savedLocal')}</Typography.Text>
      <Popconfirm
        title={t('header.resetConfirm')}
        okText={t('header.resetAll')}
        okButtonProps={{ danger: true }}
        onConfirm={pg.resetAll}
      >
        <Button danger>{t('header.resetAll')}</Button>
      </Popconfirm>
      <ExportButton config={pg.config} />
    </Flex>
  );
}

/** Title, mode switch, demo language, reset and export. */
export function AppHeader({ pg }: PlaygroundProps) {
  const t = useUiText();
  const modes = [
    { value: 'preview' as const, label: t('header.mode.preview') },
    { value: 'language' as const, label: t('header.mode.language') },
  ];
  return (
    <Layout.Header className="pg-header">
      <Typography.Text strong className="pg-header__title">
        {t('app.title')}
      </Typography.Text>
      <Segmented<Mode> value={pg.mode} onChange={pg.setMode} options={modes} />
      <LanguageSelect pg={pg} />
      <DemoFallbackTag pg={pg} />
      <HeaderActions pg={pg} />
    </Layout.Header>
  );
}
