import { describe, expect, it } from 'vitest';
import { getAt, isDefaultConfig, resetAt, setAt, setInstanceProp } from './sparse';
import type { TiaConfig } from './types';

const empty: TiaConfig = { schemaVersion: 1 };

describe('sparse helpers', () => {
  it('sets nested values without mutating the input', () => {
    const next = setAt(empty, ['global', 'tokens', 'colorPrimary'], '#00aa55');
    expect(getAt(next, ['global', 'tokens', 'colorPrimary'])).toBe('#00aa55');
    expect(empty).toEqual({ schemaVersion: 1 });
  });

  it('removes the entry when the value equals the default', () => {
    const changed = setAt(empty, ['global', 'tokens', 'borderRadius'], 10, 6);
    const back = setAt(changed, ['global', 'tokens', 'borderRadius'], 6, 6);
    expect(back).toEqual({ schemaVersion: 1 });
    expect(isDefaultConfig(back)).toBe(true);
  });

  it('reset prunes empty parents', () => {
    const changed = setAt(empty, ['screens', 'list', 'tokens', 'colorPrimary'], '#00aa55');
    expect(resetAt(changed, ['screens', 'list', 'tokens', 'colorPrimary'])).toEqual({
      schemaVersion: 1,
    });
  });

  it('keeps the component name with instance props and drops empty instances', () => {
    const target = { tiaId: 'list.save', component: 'Button', prop: 'size' };
    const changed = setInstanceProp(empty, target, 'small', 'middle');
    expect(changed.instances).toEqual({
      'list.save': { component: 'Button', props: { size: 'small' } },
    });
    expect(setInstanceProp(changed, target, 'middle', 'middle')).toEqual({ schemaVersion: 1 });
  });
});
