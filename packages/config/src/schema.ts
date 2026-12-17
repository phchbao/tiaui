import { CURRENT_SCHEMA_VERSION, MAX_LANGUAGES, MIN_LANGUAGES } from './constants';

const value = { type: ['string', 'number', 'boolean'] };
const valueMap = { type: 'object', additionalProperties: value };

const componentOverride = {
  type: 'object',
  additionalProperties: false,
  properties: { tokens: valueMap, props: valueMap },
};

const layer = {
  type: 'object',
  additionalProperties: false,
  properties: {
    tokens: valueMap,
    components: { type: 'object', additionalProperties: componentOverride },
  },
};

/**
 * JSON Schema (draft 2020-12) for `tiaui.config.json`, published as
 * `@tiaui/config/schema.json` for editor autocompletion. `validateConfig` enforces the same rules.
 */
export const configJsonSchema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://unpkg.com/@tiaui/config/dist/tiaui.config.schema.json',
  title: 'tiaui.config.json',
  type: 'object',
  required: ['schemaVersion'],
  additionalProperties: false,
  properties: {
    $schema: { type: 'string' },
    schemaVersion: { type: 'integer', minimum: 1, maximum: CURRENT_SCHEMA_VERSION },
    global: layer,
    screens: { type: 'object', additionalProperties: layer },
    instances: {
      type: 'object',
      additionalProperties: {
        type: 'object',
        required: ['component', 'props'],
        additionalProperties: false,
        properties: { component: { type: 'string' }, props: valueMap },
      },
    },
    languages: {
      type: 'array',
      items: { type: 'string' },
      minItems: MIN_LANGUAGES,
      maxItems: MAX_LANGUAGES,
      uniqueItems: true,
    },
    messages: {
      type: 'object',
      additionalProperties: { type: 'object', additionalProperties: { type: 'string' } },
    },
    removedKeys: { type: 'array', items: { type: 'string' }, uniqueItems: true },
  },
} as const;
