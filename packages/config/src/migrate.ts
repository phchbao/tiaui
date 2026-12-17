import { CURRENT_SCHEMA_VERSION } from './constants';
import type { AllowlistMap, LoadResult } from './types';
import { validateConfig } from './validate';

type RawConfig = Record<string, unknown>;

/** `migrations[n]` converts a config from version n to n + 1. */
export type MigrationMap = Record<number, (config: RawConfig) => RawConfig>;

/** Built-in migrations. Add one entry for every `CURRENT_SCHEMA_VERSION` bump. */
export const MIGRATIONS: MigrationMap = {};

export interface LoadOptions {
  allowlists: AllowlistMap;
  migrations?: MigrationMap;
  currentVersion?: number;
}

const fail = (path: string, message: string): LoadResult => ({
  ok: false,
  errors: [{ path, message }],
  warnings: [],
});

/** Upgrades `input` step by step to `target`, or returns an error message. */
export function migrateConfig(
  input: RawConfig,
  target: number,
  migrations: MigrationMap,
): RawConfig | string {
  let config = input;
  let version = Number(config.schemaVersion);
  while (version < target) {
    const step = migrations[version];
    if (!step) return `no migration from version ${version}`;
    config = { ...step(config), schemaVersion: version + 1 };
    version += 1;
  }
  return config;
}

/**
 * Parses (if a string), migrates and validates a config. A newer or invalid config is rejected;
 * callers keep their previous state when `ok` is false.
 */
export function loadConfig(input: unknown, options: LoadOptions): LoadResult {
  const target = options.currentVersion ?? CURRENT_SCHEMA_VERSION;
  const raw = parseInput(input);
  if (typeof raw === 'string') return fail('', raw);
  const version = raw.schemaVersion;
  if (!Number.isInteger(version) || (version as number) < 1) {
    return fail('schemaVersion', 'missing or not a positive integer');
  }
  if ((version as number) > target) {
    return fail('schemaVersion', `version ${String(version)} is newer than supported ${target}`);
  }
  const migrated = migrateConfig(raw, target, options.migrations ?? MIGRATIONS);
  if (typeof migrated === 'string') return fail('schemaVersion', migrated);
  return validateConfig({ ...migrated, schemaVersion: CURRENT_SCHEMA_VERSION }, options.allowlists);
}

function parseInput(input: unknown): RawConfig | string {
  if (typeof input === 'string') {
    try {
      return parseInput(JSON.parse(input));
    } catch {
      return 'not valid JSON';
    }
  }
  if (typeof input !== 'object' || input === null || Array.isArray(input))
    return 'expected an object';
  return input as RawConfig;
}
