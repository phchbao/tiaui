import { DEFAULT_LANGUAGES, resetAt, setAt } from '@tiaui/config';
import type { LanguageCode, MessageValues, TiaConfig } from '@tiaui/config';
import { baseMessages } from '@tiaui/screens';

/** Functional config update, so several edits in one event all apply. */
export type ConfigUpdate = (edit: (config: TiaConfig) => TiaConfig) => void;

export const emptyConfig = (): TiaConfig => ({ schemaVersion: 1 });

/** Stores a message value only when it differs from the base catalog. */
export function withMessageValue(config: TiaConfig, key: string, lang: string, text: string) {
  const base: Record<string, string | undefined> = baseMessages[key] ?? {};
  return setAt(config, ['messages', key, lang], text.trim() || undefined, base[lang]);
}

export const withNewKey = (config: TiaConfig, key: string, values: MessageValues): TiaConfig => ({
  ...config,
  messages: { ...config.messages, [key]: values },
});

/** Deletes a key: base keys are listed in `removedKeys`, added keys are simply dropped. */
export function withoutKey(config: TiaConfig, key: string): TiaConfig {
  const next = resetAt(config, ['messages', key]);
  if (!baseMessages[key]) return next;
  return { ...next, removedKeys: [...(next.removedKeys ?? []), key] };
}

/** Sets the language list; the default list is not stored. */
export function withLanguages(config: TiaConfig, languages: LanguageCode[]): TiaConfig {
  const isDefault = languages.join() === DEFAULT_LANGUAGES.join();
  return isDefault ? resetAt(config, ['languages']) : { ...config, languages };
}
