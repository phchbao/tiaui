# Customization

## Three layers

```
Layer 1  global      theme tokens for the whole app
Layer 2  screens.X   tokens / component tokens for one screen
Layer 3  instances.Y allowlisted props for one component instance (by tiaId)
```

A narrower layer wins over a wider one. A value that a layer does not set falls back to the next wider layer, then to the kit default.

## Allowlists

Each component exports an allowlist describing what may be customized and which control the editor shows:

```ts
export const tiaButtonAllowlist: TiaAllowlist = {
  component: 'Button',
  tokens: { borderRadius: { control: 'number', min: 0, max: 24 } },
  props: {
    variant: { control: 'enum', options: ['primary', 'default', 'danger'] },
    label: { control: 'key' },
  },
};
```

- Keys outside the allowlist are ignored and reported as validation warnings.
- `control: 'key'` means the value is a catalog key. Free text is never stored.
- Free-form CSS is never accepted.

## Config file (`tiaui.config.json`)

- It always carries `schemaVersion`.
- It is sparse: it stores only values that differ from the defaults. Resetting a value deletes its entry.
- Loading migrates older versions step by step (`migrations[n]` converts n → n+1). Newer or invalid configs are rejected with a readable error, and the previous state stays active.
- When the shape changes: bump `CURRENT_SCHEMA_VERSION`, add a migration and a migration test, and update `tiaui.config.schema.json`.

## Instance ids

Sample screens give every customizable instance a stable `tiaId` such as `list.searchBar` or `form.submit`. Never rename an id without a migration, because exported configs refer to it.
