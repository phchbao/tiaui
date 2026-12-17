import { describe, expect, it } from 'vitest';
import { buildUsedIn, isUnused, usageCount } from './usedIn';
import type { ScreenManifest } from './usedIn';
import { testAllowlists } from './testAllowlists';

const screens: ScreenManifest[] = [
  {
    id: 'list',
    instances: [
      { tiaId: 'list.search', component: 'Button', textKeys: { label: 'common.action.search' } },
      { tiaId: 'list.table', component: 'Table' },
    ],
  },
  {
    id: 'form',
    instances: [
      { tiaId: 'form.search', component: 'Button', textKeys: { label: 'common.action.search' } },
      { tiaId: 'form.save', component: 'Button', textKeys: { label: 'common.action.save' } },
      { tiaId: 'form.table', component: 'Table' },
    ],
  },
];

const input = { screens, config: { schemaVersion: 1 }, allowlists: testAllowlists };

describe('buildUsedIn', () => {
  it('lists each place as screen and component', () => {
    const usedIn = buildUsedIn(input, []);
    expect(usedIn['common.action.search']?.places).toEqual([
      { screenId: 'list', component: 'Button', tiaId: 'list.search' },
      { screenId: 'form', component: 'Button', tiaId: 'form.search' },
    ]);
  });

  it('summarizes keys used by every instance of a component', () => {
    const usedIn = buildUsedIn(input, []);
    expect(usedIn['tia.table.total']).toEqual({
      places: [],
      all: [{ component: 'Table', count: 2 }],
    });
    expect(usageCount(usedIn['tia.table.total'])).toBe(2);
  });

  it('follows key overrides from the config', () => {
    const config = {
      schemaVersion: 1,
      instances: { 'form.save': { component: 'Button', props: { label: 'common.action.submit' } } },
    };
    const usedIn = buildUsedIn({ ...input, config }, ['common.action.save']);
    expect(isUnused(usedIn['common.action.save'])).toBe(true);
    expect(usedIn['common.action.submit']?.places[0]?.tiaId).toBe('form.save');
  });

  it('reports catalog keys that are not used', () => {
    expect(isUnused(buildUsedIn(input, ['common.label.remark'])['common.label.remark'])).toBe(true);
  });
});
