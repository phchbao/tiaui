import type { TiaConfig, TokenValue } from './types';
import { prune } from './validate';

type Tree = Record<string, unknown>;

/** Reads a nested value, e.g. `getAt(config, ['screens', 'list', 'tokens', 'colorPrimary'])`. */
export function getAt(config: TiaConfig, path: readonly string[]): unknown {
  let node: unknown = config;
  for (const segment of path) {
    if (typeof node !== 'object' || node === null) return undefined;
    node = (node as Tree)[segment];
  }
  return node;
}

/**
 * Sets a nested value immutably. When `value` equals `defaultValue` (or is undefined) the entry is
 * removed instead, so the config only stores differences from defaults.
 */
export function setAt(
  config: TiaConfig,
  path: readonly string[],
  value: TokenValue | undefined,
  defaultValue?: TokenValue,
): TiaConfig {
  if (value === undefined || value === defaultValue) return resetAt(config, path);
  const next = structuredClone(config) as unknown as Tree;
  const parent = ensureParent(next, path);
  const leaf = path[path.length - 1];
  if (leaf !== undefined) parent[leaf] = value;
  return next as unknown as TiaConfig;
}

/** Removes a nested value and any objects left empty, keeping `schemaVersion`. */
export function resetAt(config: TiaConfig, path: readonly string[]): TiaConfig {
  const next = structuredClone(config) as unknown as Tree;
  let node: Tree | undefined = next;
  for (const segment of path.slice(0, -1)) {
    const child: unknown = node?.[segment];
    node = typeof child === 'object' && child !== null ? (child as Tree) : undefined;
  }
  const leaf = path[path.length - 1];
  if (node && leaf !== undefined) delete node[leaf];
  return prune(next) as unknown as TiaConfig;
}

function ensureParent(root: Tree, path: readonly string[]): Tree {
  let node = root;
  for (const segment of path.slice(0, -1)) {
    const child = node[segment];
    if (typeof child !== 'object' || child === null) node[segment] = {};
    node = node[segment] as Tree;
  }
  return node;
}

/** Sets one instance prop (layer 3); the instance entry disappears when it has no props left. */
export function setInstanceProp(
  config: TiaConfig,
  target: { tiaId: string; component: string; prop: string },
  value: TokenValue | undefined,
  defaultValue?: TokenValue,
): TiaConfig {
  const { tiaId, component, prop } = target;
  const next = setAt(config, ['instances', tiaId, 'props', prop], value, defaultValue);
  const instance = next.instances?.[tiaId];
  if (!instance) return next;
  if (!instance.props || Object.keys(instance.props).length === 0) {
    return resetAt(next, ['instances', tiaId]);
  }
  return setAt(next, ['instances', tiaId, 'component'], component);
}

/** True when the config stores nothing but its version, i.e. everything is default. */
export function isDefaultConfig(config: TiaConfig): boolean {
  return Object.keys(prune(config)).every((key) => key === 'schemaVersion');
}
