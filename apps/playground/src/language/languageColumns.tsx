import { useState } from 'react';
import { DeleteOutlined } from '@ant-design/icons';
import { Button, Flex, Input, Tag } from 'antd';
import { isBuiltinKey, isUnused } from '@tiaui/config';
import type { Catalog, LanguageCode, Place, UsedIn } from '@tiaui/config';
import { withMessageValue, withoutKey } from '../configEdits';
import type { ConfigUpdate } from '../configEdits';
import type { UiText } from '../i18n';
import { UsedInCell } from './UsedInCell';

/** What the Languages table columns read and change. */
export interface KeyTableData {
  catalog: Catalog;
  usedIn: Record<string, UsedIn>;
  missing: Record<string, LanguageCode[]>;
}

export interface ColumnsContext extends KeyTableData {
  t: UiText;
  update: ConfigUpdate;
  onJump: (place: Place) => void;
}

interface Row {
  key: string;
}

interface MessageCellProps {
  value: string;
  missing: boolean;
  label: string;
  onCommit: (text: string) => void;
}

function MessageCell({ value, missing, label, onCommit }: MessageCellProps) {
  const [draft, setDraft] = useState<string>();
  const commit = () => {
    if (draft !== undefined && draft !== value) onCommit(draft);
    setDraft(undefined);
  };
  return (
    <Input
      aria-label={label}
      status={missing ? 'error' : undefined}
      value={draft ?? value}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onPressEnter={commit}
    />
  );
}

function keyColumn(t: UiText) {
  return {
    title: t('lang.column.key'),
    key: 'key',
    width: 260,
    render: (_: unknown, { key }: Row) => (
      <Flex gap={4} align="center" wrap>
        <code>{key}</code>
        {isBuiltinKey(key) && <Tag>{t('lang.builtin')}</Tag>}
      </Flex>
    ),
  };
}

function messageColumn({ catalog, missing, update }: ColumnsContext, lang: LanguageCode) {
  return {
    title: lang,
    key: lang,
    render: (_: unknown, { key }: Row) => (
      <MessageCell
        label={`${key} (${lang})`}
        value={catalog.messages[key]?.[lang] ?? ''}
        missing={missing[key]?.includes(lang) ?? false}
        onCommit={(text) => update((c) => withMessageValue(c, key, lang, text))}
      />
    ),
  };
}

function actionsColumn({ usedIn, t, update }: ColumnsContext) {
  return {
    title: '',
    key: 'actions',
    width: 56,
    render: (_: unknown, { key }: Row) =>
      !isBuiltinKey(key) &&
      isUnused(usedIn[key]) && (
        <Button
          type="text"
          danger
          aria-label={t('lang.delete', { key })}
          icon={<DeleteOutlined />}
          onClick={() => update((c) => withoutKey(c, key))}
        />
      ),
  };
}

/** Key, Used in, one column per language, and delete for unused custom keys. */
export function languageColumns(ctx: ColumnsContext) {
  const usedInColumn = {
    title: ctx.t('lang.column.usedIn'),
    key: 'usedIn',
    width: 300,
    render: (_: unknown, { key }: Row) => (
      <UsedInCell usedIn={ctx.usedIn[key]} onJump={ctx.onJump} />
    ),
  };
  return [
    keyColumn(ctx.t),
    usedInColumn,
    ...ctx.catalog.languages.map((lang) => messageColumn(ctx, lang)),
    actionsColumn(ctx),
  ];
}
