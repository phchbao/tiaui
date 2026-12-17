import { resolveInstanceProps } from './resolve';
import type { AllowlistMap, TiaConfig } from './types';

/** One customizable component instance placed on a sample screen. */
export interface InstanceManifest {
  tiaId: string;
  component: string;
  /** Text props and the catalog key each one uses by default, e.g. `{ label: 'common.action.save' }`. */
  textKeys?: Record<string, string>;
}

export interface ScreenManifest {
  id: string;
  instances: readonly InstanceManifest[];
}

export interface Place {
  screenId: string;
  component: string;
  tiaId: string;
}

export interface UsedIn {
  /** Individual places, after removing the ones summarized in `all`. */
  places: Place[];
  /** Components whose every instance uses the key: shown as "All <component> (<count>)". */
  all: { component: string; count: number }[];
}

export interface UsedInInput {
  screens: readonly ScreenManifest[];
  config: TiaConfig;
  allowlists: AllowlistMap;
}

/** Keys an instance renders: its (possibly overridden) text props plus the component's built-ins. */
function keysOfInstance(screenId: string, inst: InstanceManifest, input: UsedInInput): string[] {
  const props = resolveInstanceProps(input.config, { ...inst, screenId });
  const keys = Object.entries(inst.textKeys ?? {}).map(([prop, fallback]) => {
    const override = props[prop];
    return typeof override === 'string' ? override : fallback;
  });
  return [...keys, ...(input.allowlists[inst.component]?.builtinKeys ?? [])];
}

function collectPlaces(input: UsedInInput) {
  const byKey = new Map<string, Place[]>();
  const instanceCount = new Map<string, number>();
  for (const screen of input.screens) {
    for (const inst of screen.instances) {
      instanceCount.set(inst.component, (instanceCount.get(inst.component) ?? 0) + 1);
      for (const key of new Set(keysOfInstance(screen.id, inst, input))) {
        const place = { screenId: screen.id, component: inst.component, tiaId: inst.tiaId };
        byKey.set(key, [...(byKey.get(key) ?? []), place]);
      }
    }
  }
  return { byKey, instanceCount };
}

function summarize(places: Place[], instanceCount: Map<string, number>): UsedIn {
  const perComponent = new Map<string, number>();
  for (const place of places) {
    perComponent.set(place.component, (perComponent.get(place.component) ?? 0) + 1);
  }
  const all: UsedIn['all'] = [];
  for (const [component, count] of perComponent) {
    if (count >= 2 && count === instanceCount.get(component)) all.push({ component, count });
  }
  const summarized = new Set(all.map((a) => a.component));
  return { places: places.filter((p) => !summarized.has(p.component)), all };
}

/** Where each key is used, computed from the screens and the current config. */
export function buildUsedIn(
  input: UsedInInput,
  catalogKeys: readonly string[],
): Record<string, UsedIn> {
  const { byKey, instanceCount } = collectPlaces(input);
  const result: Record<string, UsedIn> = {};
  for (const key of new Set([...catalogKeys, ...byKey.keys()])) {
    result[key] = summarize(byKey.get(key) ?? [], instanceCount);
  }
  return result;
}

/** Number of places a key appears in, counting each summarized component instance. */
export const usageCount = (usedIn: UsedIn | undefined): number =>
  (usedIn?.places.length ?? 0) + (usedIn?.all.reduce((sum, a) => sum + a.count, 0) ?? 0);

export const isUnused = (usedIn: UsedIn | undefined): boolean => usageCount(usedIn) === 0;
