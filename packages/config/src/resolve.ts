import type {
  AllowlistMap,
  ComponentOverride,
  LayerOverride,
  TiaConfig,
  TokenValue,
} from './types';

type Values = Record<string, TokenValue>;

/** Antd-compatible theme fragment produced from one layer (no antd import needed). */
export interface ThemeFragment {
  token: Values;
  components: Record<string, Values>;
}

/**
 * Converts one layer (global or screen) to `{ token, components }` for an antd ConfigProvider.
 * Component tokens are keyed by the allowlist's `themeKey` (the antd component name) when given.
 */
export function themeFromLayer(
  layer: LayerOverride | undefined,
  allowlists?: AllowlistMap,
): ThemeFragment {
  const components: Record<string, Values> = {};
  for (const [name, override] of Object.entries(layer?.components ?? {})) {
    if (!override.tokens) continue;
    const key = allowlists?.[name]?.themeKey ?? name;
    components[key] = { ...(components[key] ?? {}), ...override.tokens };
  }
  return { token: { ...(layer?.tokens ?? {}) }, components };
}

export const globalTheme = (config: TiaConfig, allowlists?: AllowlistMap): ThemeFragment =>
  themeFromLayer(config.global, allowlists);

export const screenTheme = (
  config: TiaConfig,
  screenId: string,
  allowlists?: AllowlistMap,
): ThemeFragment => themeFromLayer(config.screens?.[screenId], allowlists);

/** Token value with layer fallback: screen → global → `defaultValue`. */
export function resolveToken(
  config: TiaConfig,
  token: string,
  screenId?: string,
  defaultValue?: TokenValue,
): TokenValue | undefined {
  const fromScreen = screenId ? config.screens?.[screenId]?.tokens?.[token] : undefined;
  return fromScreen ?? config.global?.tokens?.[token] ?? defaultValue;
}

const componentProps = (layer: LayerOverride | undefined, component: string): Values =>
  (layer?.components?.[component] as ComponentOverride | undefined)?.props ?? {};

/**
 * Props for one instance, merged narrowest-last: global component props → screen component props
 * → instance props. Kit defaults apply for anything left unset.
 */
export function resolveInstanceProps(
  config: TiaConfig,
  target: { tiaId: string; component: string; screenId?: string },
): Values {
  const { tiaId, component, screenId } = target;
  const screen = screenId ? config.screens?.[screenId] : undefined;
  const instance = config.instances?.[tiaId];
  const own = instance?.component === component ? instance.props : {};
  return {
    ...componentProps(config.global, component),
    ...componentProps(screen, component),
    ...own,
  };
}
