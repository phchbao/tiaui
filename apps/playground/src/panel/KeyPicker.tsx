import { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Select } from 'antd';
import type { Catalog, MessageValues } from '@tiaui/config';
import { useUiText } from '../i18n';
import { NewKeyModal } from './NewKeyModal';

export interface KeyPickerProps {
  label: string;
  value: string | undefined;
  catalog: Catalog;
  onChange: (key: string | undefined) => void;
  onCreateKey: (key: string, values: MessageValues) => void;
}

const keyOptions = (catalog: Catalog) =>
  Object.entries(catalog.messages).map(([key, values]) => ({
    value: key,
    label: `${key} — ${values.en ?? ''}`,
  }));

function NewKeyButton({ catalog, onChange, onCreateKey }: Omit<KeyPickerProps, 'label' | 'value'>) {
  const t = useUiText();
  const [creating, setCreating] = useState(false);
  return (
    <>
      <Button
        aria-label={t('field.newKey')}
        icon={<PlusOutlined />}
        onClick={() => setCreating(true)}
      />
      <NewKeyModal
        open={creating}
        catalog={catalog}
        onClose={() => setCreating(false)}
        onCreate={(key, values) => {
          onCreateKey(key, values);
          onChange(key);
        }}
      />
    </>
  );
}

/** Picks an existing catalog key or creates one; literal text is never accepted. */
export function KeyPicker({ label, value, catalog, onChange, onCreateKey }: KeyPickerProps) {
  const t = useUiText();
  return (
    <Flex gap={4}>
      <Select
        aria-label={label}
        showSearch={{ optionFilterProp: 'label' }}
        allowClear
        placeholder={t('field.pickKey')}
        options={keyOptions(catalog)}
        value={value}
        onChange={(key: string | undefined) => onChange(key)}
        style={{ flex: 1, minWidth: 0 }}
      />
      <NewKeyButton catalog={catalog} onChange={onChange} onCreateKey={onCreateKey} />
    </Flex>
  );
}
