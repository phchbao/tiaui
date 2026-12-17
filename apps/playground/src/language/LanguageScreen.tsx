import { useMemo, useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Input, Segmented, Table } from 'antd';
import { buildUsedIn, duplicateMeanings, isUnused, missingTranslations } from '@tiaui/config';
import type { Catalog, Place, TiaConfig } from '@tiaui/config';
import { catalogFromConfig, screenManifests } from '@tiaui/screens';
import { tiaAllowlists } from '@tiaui/ui';
import { withLanguages, withNewKey } from '../configEdits';
import type { ConfigUpdate } from '../configEdits';
import { useUiText } from '../i18n';
import { NewKeyModal } from '../panel/NewKeyModal';
import { LanguageBar } from './LanguageBar';
import { languageColumns } from './languageColumns';
import type { KeyTableData } from './languageColumns';

type Filter = 'all' | 'missing' | 'duplicate' | 'unused';

/** Which keys the table shows. */
interface KeyView {
  filter: Filter;
  search: string;
}

export interface LanguageScreenProps {
  config: TiaConfig;
  update: ConfigUpdate;
  onJump: (place: Place) => void;
}

/** Catalog, Used in per key and missing translations for the config. */
function useKeyTableData(config: TiaConfig): KeyTableData {
  const catalog = useMemo(() => catalogFromConfig(config), [config]);
  const usedIn = useMemo(
    () =>
      buildUsedIn(
        { screens: screenManifests, config, allowlists: tiaAllowlists },
        Object.keys(catalog.messages),
      ),
    [catalog, config],
  );
  return { catalog, usedIn, missing: missingTranslations(catalog) };
}

function keysFor({ catalog, usedIn, missing }: KeyTableData, filter: Filter): string[] {
  const all = Object.keys(catalog.messages);
  if (filter === 'missing') return Object.keys(missing);
  if (filter === 'duplicate') return duplicateMeanings(catalog).flat();
  if (filter === 'unused') return all.filter((key) => isUnused(usedIn[key]));
  return all;
}

/** Rows of the filter whose key or any value contains the search text. */
function rowsFor(data: KeyTableData, { filter, search }: KeyView) {
  const term = search.trim().toLowerCase();
  const matches = (key: string) =>
    `${key} ${Object.values(data.catalog.messages[key] ?? {}).join(' ')}`
      .toLowerCase()
      .includes(term);
  return keysFor(data, filter)
    .filter((key) => !term || matches(key))
    .map((key) => ({ key }));
}

interface ViewProps {
  data: KeyTableData;
  view: KeyView;
  onView: (view: KeyView) => void;
}

function FilterSwitch({ data, view, onView }: ViewProps) {
  const t = useUiText();
  const options = [
    { value: 'all' as const, label: t('lang.filter.all') },
    {
      value: 'missing' as const,
      label: t('lang.filter.missing', { n: Object.keys(data.missing).length }),
    },
    { value: 'duplicate' as const, label: t('lang.filter.duplicate') },
    { value: 'unused' as const, label: t('lang.filter.unused') },
  ];
  return (
    <Segmented<Filter>
      value={view.filter}
      onChange={(filter) => onView({ ...view, filter })}
      options={options}
    />
  );
}

interface NewKeyButtonProps {
  catalog: Catalog;
  update: ConfigUpdate;
}

function NewKeyButton({ catalog, update }: NewKeyButtonProps) {
  const t = useUiText();
  const [creating, setCreating] = useState(false);
  return (
    <>
      <Button icon={<PlusOutlined />} onClick={() => setCreating(true)}>
        {t('lang.newKey')}
      </Button>
      <NewKeyModal
        open={creating}
        catalog={catalog}
        onClose={() => setCreating(false)}
        onCreate={(key, values) => update((c) => withNewKey(c, key, values))}
      />
    </>
  );
}

interface ToolbarProps extends ViewProps {
  update: ConfigUpdate;
}

/** Search, filter and new key. */
function LanguageToolbar({ data, view, onView, update }: ToolbarProps) {
  const t = useUiText();
  return (
    <Flex gap="small" wrap>
      <Input.Search
        aria-label={t('lang.searchAria')}
        placeholder={t('lang.searchPlaceholder')}
        allowClear
        value={view.search}
        onChange={(e) => onView({ ...view, search: e.target.value })}
        style={{ width: 280 }}
      />
      <FilterSwitch data={data} view={view} onView={onView} />
      <NewKeyButton catalog={data.catalog} update={update} />
    </Flex>
  );
}

/** Every key with Used in, one column per language, filters and key/language management. */
export function LanguageScreen({ config, update, onJump }: LanguageScreenProps) {
  const t = useUiText();
  const [view, setView] = useState<KeyView>({ filter: 'all', search: '' });
  const data = useKeyTableData(config);
  return (
    <Flex vertical gap="middle">
      <LanguageBar
        languages={data.catalog.languages}
        onChange={(languages) => update((c) => withLanguages(c, languages))}
      />
      <LanguageToolbar data={data} view={view} onView={setView} update={update} />
      <Table
        rowKey="key"
        size="small"
        columns={languageColumns({ ...data, t, update, onJump })}
        dataSource={rowsFor(data, view)}
        pagination={{ pageSize: 50 }}
      />
    </Flex>
  );
}
