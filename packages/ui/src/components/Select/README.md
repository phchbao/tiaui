# TiaSelect

```tsx
<TiaSelect options={[{ value: 'new', label: t('common.status.new') }]} value={status} onValueChange={setStatus} />
<TiaSelect mode="multiple" options={tags} defaultValue={[]} />
```

| Prop                                       | Notes                                             |
| ------------------------------------------ | ------------------------------------------------- |
| `options`                                  | `{ value, label, disabled? }[]`                   |
| `mode`                                     | `single` (default) or `multiple`                  |
| `value` / `defaultValue` / `onValueChange` | `string`, `string[]` or `null`                    |
| `placeholder`                              | Defaults to the built-in `tia.select.placeholder` |

**Customizable:** token `optionSelectedBg`; props `size`, `variant`, `allowClear`, `showSearch`,
`placeholder` (catalog key).
