import { describe, expect, it } from 'vitest';
import { validateConfig } from './validate';
import { testAllowlists } from './testAllowlists';

describe('validateConfig', () => {
  it('accepts a minimal config', () => {
    expect(validateConfig({ schemaVersion: 1 }, testAllowlists)).toEqual({
      ok: true,
      config: { schemaVersion: 1 },
      warnings: [],
    });
  });

  it('ignores a prop that is not on the allowlist and warns about it', () => {
    const result = validateConfig(
      {
        schemaVersion: 1,
        instances: { 'list.save': { component: 'Button', props: { glow: true, size: 'small' } } },
      },
      testAllowlists,
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.config.instances?.['list.save']?.props).toEqual({ size: 'small' });
    expect(result.warnings).toEqual([
      { path: 'instances.list.save.props.glow', message: 'not on the allowlist; ignored' },
    ]);
  });

  it('warns about and drops unknown components', () => {
    const result = validateConfig(
      { schemaVersion: 1, global: { components: { Rocket: { props: { x: 1 } } } } },
      testAllowlists,
    );
    expect(result.ok && result.config).toEqual({ schemaVersion: 1 });
    expect(result.warnings[0]?.path).toBe('global.components.Rocket');
  });

  it('rejects values of the wrong type and lists failing fields', () => {
    const result = validateConfig(
      {
        schemaVersion: 1,
        global: { tokens: { colorPrimary: 'blue', borderRadius: 99 } },
        screens: { list: { components: { Button: { props: { size: 'huge' } } } } },
      },
      testAllowlists,
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.map((e) => e.path)).toEqual([
      'global.tokens.colorPrimary',
      'global.tokens.borderRadius',
      'screens.list.components.Button.props.size',
    ]);
  });

  it('rejects free text where a key is expected', () => {
    const result = validateConfig(
      { schemaVersion: 1, instances: { a: { component: 'Button', props: { label: 'Save now' } } } },
      testAllowlists,
    );
    expect(result.ok).toBe(false);
  });

  it('enforces language rules', () => {
    const bad = (languages: unknown) =>
      validateConfig({ schemaVersion: 1, languages }, testAllowlists).ok === false;
    expect(bad(['vi', 'ko'])).toBe(true);
    expect(bad(['en'])).toBe(true);
    expect(bad(['en', 'vi', 'ko', 'ja', 'th'])).toBe(true);
    expect(bad(['en', 'xx'])).toBe(true);
    expect(bad(['en', 'vi', 'ko'])).toBe(false);
  });

  it('rejects malformed keys, unknown fields and removal of built-in keys', () => {
    const result = validateConfig(
      {
        schemaVersion: 1,
        extra: 1,
        messages: { Save: { en: 'Save' } },
        removedKeys: ['tia.table.total'],
      },
      testAllowlists,
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.map((e) => e.path)).toEqual(['extra', 'messages.Save', 'removedKeys']);
  });
});
