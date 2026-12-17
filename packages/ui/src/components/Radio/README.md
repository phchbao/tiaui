# TiaRadio

A radio group: pick exactly one of a few visible options.

```tsx
<TiaRadio options={[{ value: 'm', label: t('form.option.male') }]} value={v} onValueChange={setV} />
<TiaRadio look="button" options={periods} defaultValue="week" />
```

| Prop                                       | Notes                                     |
| ------------------------------------------ | ----------------------------------------- |
| `options`                                  | `{ value, label, disabled? }[]`           |
| `value` / `defaultValue` / `onValueChange` | Selected option value                     |
| `look`                                     | `default` (round) or `button` (segmented) |

**Customizable:** token `buttonSolidCheckedBg`; props `look`, `size`.
