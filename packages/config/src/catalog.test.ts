import { describe, expect, it } from 'vitest';
import {
  canRemoveLanguage,
  cannotAddLanguage,
  duplicateMeanings,
  missingTranslations,
  newKeyIssues,
  resolveCatalog,
  translate,
} from './catalog';

const base = {
  'common.msg.noData': { en: 'No data', vi: 'Không có dữ liệu' },
  'common.action.search': { en: 'Search', vi: 'Tìm kiếm' },
  'common.action.find': { en: 'search', vi: 'Tìm' },
  'tia.table.total': { en: 'Total {n}', vi: 'Tổng {n}' },
};

describe('catalog', () => {
  const catalog = resolveCatalog(base, {
    schemaVersion: 1,
    languages: ['en', 'vi', 'ko'],
    messages: { 'common.action.search': { ko: '검색' } },
    removedKeys: ['common.action.find'],
  });

  it('merges config changes over the base and drops removed keys', () => {
    expect(catalog.messages['common.action.search']).toEqual({
      en: 'Search',
      vi: 'Tìm kiếm',
      ko: '검색',
    });
    expect(catalog.messages['common.action.find']).toBeUndefined();
    expect(catalog.languages).toEqual(['en', 'vi', 'ko']);
  });

  it('falls back to English, then to the key, and interpolates', () => {
    expect(translate(catalog, 'ko', 'common.msg.noData')).toBe('No data');
    expect(translate(catalog, 'vi', 'missing.key.here')).toBe('missing.key.here');
    expect(translate(catalog, 'vi', 'tia.table.total', { n: 5 })).toBe('Tổng 5');
  });

  it('finds missing translations', () => {
    expect(missingTranslations(catalog)).toEqual({
      'common.msg.noData': ['ko'],
      'tia.table.total': ['ko'],
    });
  });

  it('groups keys with the same English text', () => {
    expect(duplicateMeanings(resolveCatalog(base, { schemaVersion: 1 }))).toEqual([
      ['common.action.search', 'common.action.find'],
    ]);
  });

  it('limits languages to four and keeps English', () => {
    expect(cannotAddLanguage(['en', 'vi', 'ko', 'ja'], 'th')).toBe('At most 4 languages');
    expect(cannotAddLanguage(['en', 'vi'], 'ko')).toBeUndefined();
    expect(canRemoveLanguage(['en', 'vi', 'ko'], 'en')).toBe(false);
    expect(canRemoveLanguage(['en', 'vi', 'ko'], 'ko')).toBe(true);
  });

  it('requires en and vi and a well-formed key for new keys', () => {
    expect(newKeyIssues('common.action.export', { en: 'Export' }, catalog)).toEqual([
      'A value for "vi" is required',
    ]);
    expect(newKeyIssues('tia.x.y', { en: 'a', vi: 'b' }, catalog)).toContain(
      'tia.* keys are reserved for built-in texts',
    );
    expect(newKeyIssues('Export', { en: 'a', vi: 'b' }, catalog)).toContain(
      'Key must look like group.type.meaning',
    );
  });
});
