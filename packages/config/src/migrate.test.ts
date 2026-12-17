import { describe, expect, it } from 'vitest';
import { loadConfig, migrateConfig } from './migrate';
import { testAllowlists } from './testAllowlists';

describe('migrateConfig', () => {
  it('applies migrations step by step', () => {
    const migrations = {
      1: (c: Record<string, unknown>) => ({ ...c, a: 1 }),
      2: (c: Record<string, unknown>) => ({ ...c, b: (c.a as number) + 1 }),
    };
    expect(migrateConfig({ schemaVersion: 1 }, 3, migrations)).toEqual({
      schemaVersion: 3,
      a: 1,
      b: 2,
    });
  });

  it('reports a missing step', () => {
    expect(migrateConfig({ schemaVersion: 1 }, 2, {})).toBe('no migration from version 1');
  });
});

describe('loadConfig', () => {
  it('migrates an older supported version and keeps its values', () => {
    const migrations = {
      1: ({ theme, ...rest }: Record<string, unknown>) => ({
        ...rest,
        global: { tokens: { colorPrimary: theme } },
      }),
    };
    const result = loadConfig(
      { schemaVersion: 1, theme: '#00aa55' },
      { allowlists: testAllowlists, migrations, currentVersion: 2 },
    );
    expect(result.ok && result.config.global?.tokens?.colorPrimary).toBe('#00aa55');
  });

  it('rejects a newer version', () => {
    const result = loadConfig({ schemaVersion: 99 }, { allowlists: testAllowlists });
    expect(result.ok).toBe(false);
    expect(!result.ok && result.errors[0]?.message).toMatch(/newer/);
  });

  it('parses JSON strings and rejects invalid JSON', () => {
    expect(loadConfig('{"schemaVersion":1}', { allowlists: testAllowlists }).ok).toBe(true);
    expect(loadConfig('{oops', { allowlists: testAllowlists }).ok).toBe(false);
  });

  it('rejects a config without a version', () => {
    expect(loadConfig({}, { allowlists: testAllowlists }).ok).toBe(false);
  });
});
