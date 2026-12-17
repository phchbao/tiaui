/** A customizable value: a color/size/enum/key string, a number or a boolean. */
export type TokenValue = string | number | boolean;

export type LanguageCode = string;

/** Tokens and props for one component inside a layer (global or screen). */
export interface ComponentOverride {
  tokens?: Record<string, TokenValue>;
  props?: Record<string, TokenValue>;
}

/** Layer 1 (global) and layer 2 (screen) share this shape. */
export interface LayerOverride {
  tokens?: Record<string, TokenValue>;
  components?: Record<string, ComponentOverride>;
}

/** Layer 3: allowlisted props for one component instance, addressed by its `tiaId`. */
export interface InstanceOverride {
  component: string;
  props: Record<string, TokenValue>;
}

/** Message values per language; a missing language falls back to `en`. */
export type MessageValues = Record<LanguageCode, string>;

/** The `tiaui.config.json` document. Sparse: only values that differ from defaults are stored. */
export interface TiaConfig {
  schemaVersion: number;
  global?: LayerOverride;
  screens?: Record<string, LayerOverride>;
  instances?: Record<string, InstanceOverride>;
  /** Active languages; omitted means the default `["en", "vi"]`. */
  languages?: LanguageCode[];
  /** Changed or added messages, merged over the base catalog. */
  messages?: Record<string, MessageValues>;
  /** Base-catalog keys the user deleted. */
  removedKeys?: string[];
}

export type Control =
  | { control: 'color' }
  | { control: 'number'; min?: number; max?: number; step?: number }
  | { control: 'enum'; options: readonly string[] }
  | { control: 'boolean' }
  | { control: 'key' };

/** What one component (or the global layer) allows to be customized. */
export interface Allowlist {
  component: string;
  /** Ant Design component whose tokens these are, when it differs from `component`. */
  themeKey?: string;
  tokens: Record<string, Control>;
  props: Record<string, Control>;
  /** Built-in `tia.*` keys rendered by every instance of this component. */
  builtinKeys?: readonly string[];
}

/** Allowlists by component name. The key `global` holds the global token allowlist. */
export type AllowlistMap = Record<string, Allowlist>;

export interface Issue {
  path: string;
  message: string;
}

export type LoadResult =
  | { ok: true; config: TiaConfig; warnings: Issue[] }
  | { ok: false; errors: Issue[]; warnings: Issue[] };

/** A full catalog: every key with values for the active languages. */
export interface Catalog {
  languages: LanguageCode[];
  messages: Record<string, MessageValues>;
}
