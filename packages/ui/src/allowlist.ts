/**
 * Allowlist descriptors: what may be customized for each component and which editor control to
 * show. Structurally identical to `Allowlist` in `@tiaui/config` (the kit does not import it).
 */
export type TiaControl =
  | { control: 'color' }
  | { control: 'number'; min?: number; max?: number; step?: number }
  | { control: 'enum'; options: readonly string[] }
  | { control: 'boolean' }
  | { control: 'key' };

export interface TiaAllowlist {
  component: string;
  /** Ant Design component whose tokens these are, when it differs from `component`. */
  themeKey?: string;
  tokens: Record<string, TiaControl>;
  props: Record<string, TiaControl>;
  builtinKeys?: readonly string[];
}

export const sizeControl = { control: 'enum', options: ['small', 'middle', 'large'] } as const;
export const radiusControl = { control: 'number', min: 0, max: 24 } as const;

/** Global (layer 1/2) tokens: a deliberately small, safe set of Ant Design seed tokens. */
export const tiaGlobalAllowlist: TiaAllowlist = {
  component: 'global',
  tokens: {
    colorPrimary: { control: 'color' },
    colorSuccess: { control: 'color' },
    colorWarning: { control: 'color' },
    colorError: { control: 'color' },
    colorBgLayout: { control: 'color' },
    borderRadius: radiusControl,
    fontSize: { control: 'number', min: 12, max: 18 },
    controlHeight: { control: 'number', min: 24, max: 48 },
  },
  props: {},
};
