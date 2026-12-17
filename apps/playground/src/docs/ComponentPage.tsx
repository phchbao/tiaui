import type { ReactNode } from 'react';
import { Button, Flex, Table, Tag, Typography } from 'antd';
import { tiaAllowlists } from '@tiaui/ui';
import { uiI18n, useUiText } from '../i18n';
import type { UiText } from '../i18n';
import { controlLabel } from '../panel/controlLabels';
import { screensUsing } from './catalog';
import type { ComponentDoc } from './catalog';
import { CodeBlock, InlineCode } from './CodeBlock';
import { readmeOf } from './readme';
import type { ReadmeParts } from './readme';

export interface ComponentPageProps {
  doc: ComponentDoc;
  /** The live demo, already wrapped in the configured providers. */
  demo: ReactNode;
  onOpenScreen: (screenId: string) => void;
}

function Customizable({ componentKey, t }: { componentKey: string; t: UiText }) {
  const allowlist = tiaAllowlists[componentKey];
  const names = [...Object.keys(allowlist?.tokens ?? {}), ...Object.keys(allowlist?.props ?? {})];
  if (names.length === 0)
    return <Typography.Text type="secondary">{t('doc.onlyGlobal')}</Typography.Text>;
  return (
    <Flex gap={6} wrap>
      {names.map((name) => (
        <Tag key={name} title={name}>
          {controlLabel(name, t)}
        </Tag>
      ))}
    </Flex>
  );
}

interface SectionProps {
  doc: ComponentDoc;
  t: UiText;
}

interface UsageSectionProps extends SectionProps {
  readme: ReadmeParts;
}

interface UsedInSectionProps extends SectionProps {
  onOpenScreen: (screenId: string) => void;
}

interface PropsTableProps {
  props: [string, string][];
  t: UiText;
}

const propColumns = (t: UiText) => [
  {
    title: t('doc.prop'),
    key: 'prop',
    width: '35%',
    render: (_: unknown, row: [string, string]) => <InlineCode text={row[0]} />,
  },
  {
    title: t('doc.description'),
    key: 'note',
    render: (_: unknown, row: [string, string]) => <InlineCode text={row[1]} />,
  },
];

function PropsTable({ props, t }: PropsTableProps) {
  return (
    <Table
      size="small"
      pagination={false}
      rowKey={(row) => row[0]}
      dataSource={props}
      columns={propColumns(t)}
    />
  );
}

function UsageSection({ doc, readme, t }: UsageSectionProps) {
  const usage = `import { ${doc.name} } from '@tiaui/ui';\n\n${readme.usage}`;
  return (
    <>
      <Typography.Title level={4}>{t('doc.usage')}</Typography.Title>
      {uiI18n.language !== 'en' && (
        <Typography.Paragraph type="secondary">{t('doc.readmeEnglish')}</Typography.Paragraph>
      )}
      <CodeBlock code={usage} />
      <Typography.Title level={4}>{t('doc.props')}</Typography.Title>
      <PropsTable props={readme.props} t={t} />
      {readme.notes.map((note) => (
        <Typography.Paragraph key={note} className="pg-doc__note">
          <InlineCode text={note} />
        </Typography.Paragraph>
      ))}
    </>
  );
}

function CustomizeSection({ doc, t }: SectionProps) {
  const builtinKeys = tiaAllowlists[doc.key]?.builtinKeys ?? [];
  return (
    <>
      <Typography.Title level={4}>{t('doc.customize')}</Typography.Title>
      <Typography.Paragraph type="secondary">
        {t('doc.customizeHint', { name: doc.name })}
      </Typography.Paragraph>
      <Customizable componentKey={doc.key} t={t} />
      {builtinKeys.length > 0 && (
        <Typography.Paragraph type="secondary" style={{ marginTop: 12 }}>
          {t('doc.builtinTexts')}{' '}
          <InlineCode text={builtinKeys.map((k) => `\`${k}\``).join(', ')} />
        </Typography.Paragraph>
      )}
    </>
  );
}

function UsedInSection({ doc, t, onOpenScreen }: UsedInSectionProps) {
  const usedOn = screensUsing(doc.key);
  return (
    <>
      <Typography.Title level={4}>{t('doc.usedIn')}</Typography.Title>
      <Flex gap="small" wrap>
        {usedOn.length === 0 && (
          <Typography.Text type="secondary">{t('doc.onlyDemo')}</Typography.Text>
        )}
        {usedOn.map((id) => (
          <Button key={id} size="small" onClick={() => onOpenScreen(id)}>
            {t(`screen.name.${id}`)}
          </Button>
        ))}
      </Flex>
    </>
  );
}

/** One component: what it is for, a live demo, usage code, props, settings and where it is used. */
export function ComponentPage({ doc, demo, onOpenScreen }: ComponentPageProps) {
  const t = useUiText();
  return (
    <article className="pg-doc">
      <Flex align="center" gap="small">
        <Typography.Title level={2} style={{ margin: 0 }}>
          {doc.name}
        </Typography.Title>
        <Tag>{t(`group.${doc.group}`)}</Tag>
      </Flex>
      <Typography.Paragraph type="secondary" className="pg-doc__summary">
        <InlineCode text={t(`summary.${doc.key}`)} />
      </Typography.Paragraph>
      <Typography.Title level={4}>{t('doc.demo')}</Typography.Title>
      <div className="pg-doc__demo">{demo}</div>
      <UsageSection doc={doc} readme={readmeOf(doc.key)} t={t} />
      <CustomizeSection doc={doc} t={t} />
      <UsedInSection doc={doc} t={t} onOpenScreen={onOpenScreen} />
    </article>
  );
}
