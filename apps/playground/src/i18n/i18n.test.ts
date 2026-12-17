import { describe, expect, it } from 'vitest';
import { SUPPORTED_LANGUAGES } from '@tiaui/config';
import { tiaAllowlists, tiaGlobalAllowlist } from '@tiaui/ui';
import { en } from './en';
import { uiMessages } from './index';

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join();

describe('playground interface texts', () => {
  it('cover every supported language', () => {
    expect(Object.keys(uiMessages).sort()).toEqual(Object.keys(SUPPORTED_LANGUAGES).sort());
  });

  it.each(Object.keys(uiMessages))(
    '%s has every key, non-empty, with the same placeholders',
    (lang) => {
      const messages: Record<string, string> = uiMessages[lang] ?? {};
      expect(Object.keys(messages).sort()).toEqual(Object.keys(en).sort());
      for (const [key, source] of Object.entries(en)) {
        const text = messages[key] ?? '';
        expect(text, `${lang} ${key}`).toBeTruthy();
        expect(placeholders(text), `${lang} ${key}`).toBe(placeholders(source));
      }
    },
  );
});

describe('setting names', () => {
  it('every allowlisted token and prop has a translated label', () => {
    const lists = [tiaGlobalAllowlist, ...Object.values(tiaAllowlists)];
    const names = lists.flatMap((a) => [...Object.keys(a.tokens), ...Object.keys(a.props)]);
    const missing = names.filter((name) => !(`control.${name}` in en));
    expect(missing).toEqual([]);
  });
});
