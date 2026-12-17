import type { ReactNode } from 'react';
import { Button, Flex, Typography } from 'antd';
import { useUiText } from '../i18n';
import { componentsOnScreen, docOf } from './catalog';

export interface ScreenPageProps {
  screenId: string;
  /** The screen, already wrapped in the configured providers. */
  screen: ReactNode;
  onOpenComponent: (key: string) => void;
}

/** An example screen with a header that names it and lists the components it is built from. */
export function ScreenPage({ screenId, screen, onOpenComponent }: ScreenPageProps) {
  const t = useUiText();
  return (
    <article className="pg-doc pg-doc--wide">
      <Typography.Title level={2} style={{ margin: 0 }}>
        {t('screen.example', { name: t(`screen.name.${screenId}`) })}
      </Typography.Title>
      <Typography.Paragraph type="secondary" className="pg-doc__summary">
        {t(`screen.summary.${screenId}`)}
      </Typography.Paragraph>
      <Flex gap={6} wrap align="center" style={{ marginBottom: 16 }}>
        <Typography.Text type="secondary">{t('screen.builtWith')}</Typography.Text>
        {componentsOnScreen(screenId).map((key) => (
          <Button key={key} size="small" onClick={() => onOpenComponent(key)}>
            {docOf(key)?.name ?? key}
          </Button>
        ))}
      </Flex>
      <div className="pg-screen">{screen}</div>
    </article>
  );
}
