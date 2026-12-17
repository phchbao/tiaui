import {
  BUILTIN_KEY_PREFIX,
  CURRENT_SCHEMA_VERSION,
  KEY_PATTERN,
  MAX_LANGUAGES,
  MIN_LANGUAGES,
  REQUIRED_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from './constants';
import type {
  AllowlistMap,
  ComponentOverride,
  Control,
  InstanceOverride,
  Issue,
  LayerOverride,
  LoadResult,
  TiaConfig,
  TokenValue,
} from './types';

interface Ctx {
  allowlists: AllowlistMap;
  errors: Issue[];
  warnings: Issue[];
}

const TOP_LEVEL_KEYS = new Set([
  '$schema',
  'schemaVersion',
  'global',
  'screens',
  'instances',
  'languages',
  'messages',
  'removedKeys',
]);

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Returns a message when `value` does not fit `control`, otherwise `undefined`. */
export function controlMismatch(control: Control, value: unknown): string | undefined {
  switch (control.control) {
    case 'color':
      return typeof value === 'string' && /^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)
        ? undefined
        : 'expected a hex color like #1677ff';
    case 'number':
      return numberMismatch(control, value);
    case 'enum':
      return control.options.includes(String(value))
        ? undefined
        : `expected one of ${control.options.join(', ')}`;
    case 'boolean':
      return typeof value === 'boolean' ? undefined : 'expected true or false';
    case 'key':
      return typeof value === 'string' && KEY_PATTERN.test(value)
        ? undefined
        : 'expected a catalog key';
  }
}

function numberMismatch(control: Extract<Control, { control: 'number' }>, value: unknown) {
  if (typeof value !== 'number' || Number.isNaN(value)) return 'expected a number';
  if (control.min !== undefined && value < control.min) return `must be >= ${control.min}`;
  if (control.max !== undefined && value > control.max) return `must be <= ${control.max}`;
  return undefined;
}

/** Keeps allowlisted, well-typed values; unknown keys become warnings, bad values errors. */
function checkValues(
  values: unknown,
  allowed: Record<string, Control>,
  path: string,
  ctx: Ctx,
): Record<string, TokenValue> | undefined {
  if (values === undefined) return undefined;
  if (!isRecord(values)) {
    ctx.errors.push({ path, message: 'expected an object' });
    return undefined;
  }
  const kept: Record<string, TokenValue> = {};
  for (const [key, value] of Object.entries(values)) {
    const control = allowed[key];
    if (!control) {
      ctx.warnings.push({ path: `${path}.${key}`, message: 'not on the allowlist; ignored' });
      continue;
    }
    const mismatch = controlMismatch(control, value);
    if (mismatch) ctx.errors.push({ path: `${path}.${key}`, message: mismatch });
    else kept[key] = value as TokenValue;
  }
  return kept;
}

function checkComponent(name: string, override: unknown, path: string, ctx: Ctx) {
  const allowlist = ctx.allowlists[name];
  if (!allowlist) {
    ctx.warnings.push({ path, message: `unknown component "${name}"; ignored` });
    return undefined;
  }
  if (!isRecord(override)) {
    ctx.errors.push({ path, message: 'expected an object' });
    return undefined;
  }
  const result: ComponentOverride = {};
  const tokens = checkValues(override.tokens, allowlist.tokens, `${path}.tokens`, ctx);
  const props = checkValues(override.props, allowlist.props, `${path}.props`, ctx);
  if (tokens) result.tokens = tokens;
  if (props) result.props = props;
  return result;
}

function checkLayer(layer: unknown, path: string, ctx: Ctx): LayerOverride | undefined {
  if (layer === undefined) return undefined;
  if (!isRecord(layer)) {
    ctx.errors.push({ path, message: 'expected an object' });
    return undefined;
  }
  const result: LayerOverride = {};
  const globalTokens = ctx.allowlists.global?.tokens ?? {};
  const tokens = checkValues(layer.tokens, globalTokens, `${path}.tokens`, ctx);
  if (tokens) result.tokens = tokens;
  if (layer.components === undefined) return result;
  if (!isRecord(layer.components)) {
    ctx.errors.push({ path: `${path}.components`, message: 'expected an object' });
    return result;
  }
  result.components = {};
  for (const [name, override] of Object.entries(layer.components)) {
    const checked = checkComponent(name, override, `${path}.components.${name}`, ctx);
    if (checked) result.components[name] = checked;
  }
  return result;
}

function checkScreens(screens: unknown, ctx: Ctx) {
  if (screens === undefined) return undefined;
  if (!isRecord(screens)) {
    ctx.errors.push({ path: 'screens', message: 'expected an object' });
    return undefined;
  }
  const result: Record<string, LayerOverride> = {};
  for (const [id, layer] of Object.entries(screens)) {
    const checked = checkLayer(layer, `screens.${id}`, ctx);
    if (checked) result[id] = checked;
  }
  return result;
}

function checkInstance(id: string, instance: unknown, ctx: Ctx): InstanceOverride | undefined {
  const path = `instances.${id}`;
  if (!isRecord(instance) || typeof instance.component !== 'string') {
    ctx.errors.push({ path, message: 'expected { component, props }' });
    return undefined;
  }
  const allowlist = ctx.allowlists[instance.component];
  if (!allowlist) {
    ctx.warnings.push({ path, message: `unknown component "${instance.component}"; ignored` });
    return undefined;
  }
  const props = checkValues(instance.props ?? {}, allowlist.props, `${path}.props`, ctx) ?? {};
  return { component: instance.component, props };
}

function checkInstances(instances: unknown, ctx: Ctx) {
  if (instances === undefined) return undefined;
  if (!isRecord(instances)) {
    ctx.errors.push({ path: 'instances', message: 'expected an object' });
    return undefined;
  }
  const result: Record<string, InstanceOverride> = {};
  for (const [id, instance] of Object.entries(instances)) {
    const checked = checkInstance(id, instance, ctx);
    if (checked) result[id] = checked;
  }
  return result;
}

/** Problems with a language list, or an empty array when it is valid. */
export function languageIssues(languages: unknown): string[] {
  if (!Array.isArray(languages)) return ['expected an array of language codes'];
  const issues: string[] = [];
  if (!languages.includes(REQUIRED_LANGUAGE)) issues.push(`"${REQUIRED_LANGUAGE}" is required`);
  if (languages.length < MIN_LANGUAGES || languages.length > MAX_LANGUAGES) {
    issues.push(`must have ${MIN_LANGUAGES} to ${MAX_LANGUAGES} languages`);
  }
  if (new Set(languages).size !== languages.length) issues.push('languages must be unique');
  for (const lang of languages) {
    if (!SUPPORTED_LANGUAGES[String(lang)]) issues.push(`"${String(lang)}" is not supported`);
  }
  return issues;
}

function checkMessages(messages: unknown, ctx: Ctx) {
  if (messages === undefined) return undefined;
  if (!isRecord(messages)) {
    ctx.errors.push({ path: 'messages', message: 'expected an object' });
    return undefined;
  }
  for (const [key, values] of Object.entries(messages)) {
    const path = `messages.${key}`;
    if (!KEY_PATTERN.test(key))
      ctx.errors.push({ path, message: 'key must look like group.type.meaning' });
    const valid = isRecord(values) && Object.values(values).every((v) => typeof v === 'string');
    if (!valid) ctx.errors.push({ path, message: 'expected { <lang>: string }' });
  }
  return messages as TiaConfig['messages'];
}

function checkRemovedKeys(removed: unknown, ctx: Ctx) {
  if (removed === undefined) return undefined;
  const valid = Array.isArray(removed) && removed.every((k) => typeof k === 'string');
  if (!valid) {
    ctx.errors.push({ path: 'removedKeys', message: 'expected an array of keys' });
    return undefined;
  }
  for (const key of removed as string[]) {
    if (key.startsWith(BUILTIN_KEY_PREFIX)) {
      ctx.errors.push({ path: 'removedKeys', message: `built-in key "${key}" cannot be removed` });
    }
  }
  return removed as string[];
}

function checkTopLevel(input: Record<string, unknown>, ctx: Ctx) {
  for (const key of Object.keys(input)) {
    if (!TOP_LEVEL_KEYS.has(key))
      ctx.errors.push({ path: key, message: 'unknown top-level field' });
  }
  if (input.schemaVersion !== CURRENT_SCHEMA_VERSION) {
    ctx.errors.push({ path: 'schemaVersion', message: `expected ${CURRENT_SCHEMA_VERSION}` });
  }
  if (input.languages === undefined) return;
  for (const message of languageIssues(input.languages))
    ctx.errors.push({ path: 'languages', message });
}

/**
 * Validates a config that is already at `CURRENT_SCHEMA_VERSION`. Returns a cleaned copy with
 * non-allowlisted keys removed (reported as warnings), or the list of errors.
 */
export function validateConfig(input: unknown, allowlists: AllowlistMap): LoadResult {
  const ctx: Ctx = { allowlists, errors: [], warnings: [] };
  if (!isRecord(input))
    return { ok: false, errors: [{ path: '', message: 'expected an object' }], warnings: [] };
  checkTopLevel(input, ctx);
  const config = prune({
    schemaVersion: CURRENT_SCHEMA_VERSION,
    global: checkLayer(input.global, 'global', ctx),
    screens: checkScreens(input.screens, ctx),
    instances: checkInstances(input.instances, ctx),
    languages: input.languages as string[] | undefined,
    messages: checkMessages(input.messages, ctx),
    removedKeys: checkRemovedKeys(input.removedKeys, ctx),
  });
  if (ctx.errors.length > 0) return { ok: false, errors: ctx.errors, warnings: ctx.warnings };
  return { ok: true, config, warnings: ctx.warnings };
}

/** Drops undefined fields and empty objects, keeping the config sparse. */
export function prune<T>(value: T): T {
  if (Array.isArray(value)) return value;
  if (!isRecord(value)) return value;
  const out: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value)) {
    const cleaned = prune(child);
    if (cleaned === undefined) continue;
    if (isRecord(cleaned) && Object.keys(cleaned).length === 0) continue;
    out[key] = cleaned;
  }
  return out as T;
}
