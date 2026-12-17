import { useState } from 'react';
import { Alert, Flex, Input, Modal } from 'antd';
import { newKeyIssues } from '@tiaui/config';
import type { Catalog, MessageValues } from '@tiaui/config';
import { useUiText } from '../i18n';

export interface NewKeyModalProps {
  open: boolean;
  catalog: Catalog;
  onClose: () => void;
  onCreate: (key: string, values: MessageValues) => void;
}

interface NewKeyDraft {
  key: string;
  values: MessageValues;
  issues: string[];
  setKey: (key: string) => void;
  setValues: (values: MessageValues) => void;
  close: () => void;
}

interface NewKeyFormProps {
  draft: NewKeyDraft;
  languages: Catalog['languages'];
}

function useNewKeyDraft(catalog: Catalog, onClose: () => void): NewKeyDraft {
  const [key, setKey] = useState('');
  const [values, setValues] = useState<MessageValues>({});
  const close = () => {
    setKey('');
    setValues({});
    onClose();
  };
  return { key, values, issues: newKeyIssues(key, values, catalog), setKey, setValues, close };
}

function ValueInputs({ draft, languages }: NewKeyFormProps) {
  const t = useUiText();
  return languages.map((lang) => (
    <Input
      key={lang}
      aria-label={t('newKey.value', { lang })}
      addonBefore={lang}
      value={draft.values[lang] ?? ''}
      onChange={(e) => draft.setValues({ ...draft.values, [lang]: e.target.value })}
    />
  ));
}

function NewKeyForm({ draft, languages }: NewKeyFormProps) {
  const t = useUiText();
  return (
    <Flex vertical gap="small">
      <Input
        aria-label={t('newKey.key')}
        placeholder={t('newKey.keyPlaceholder')}
        value={draft.key}
        onChange={(e) => draft.setKey(e.target.value.trim())}
      />
      <ValueInputs draft={draft} languages={languages} />
      {draft.issues.length > 0 && <Alert type="info" showIcon title={draft.issues.join(' · ')} />}
    </Flex>
  );
}

/** Creates a catalog key; `en` and `vi` values are required, other active languages are optional. */
export function NewKeyModal({ open, catalog, onClose, onCreate }: NewKeyModalProps) {
  const t = useUiText();
  const draft = useNewKeyDraft(catalog, onClose);
  return (
    <Modal
      title={t('newKey.title')}
      open={open}
      okText={t('newKey.create')}
      okButtonProps={{ disabled: draft.issues.length > 0 }}
      onOk={() => {
        onCreate(draft.key, draft.values);
        draft.close();
      }}
      onCancel={draft.close}
    >
      <NewKeyForm draft={draft} languages={catalog.languages} />
    </Modal>
  );
}
