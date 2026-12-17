# TiaDatePicker

```tsx
<TiaDatePicker value={date} onValueChange={setDate} format="DD/MM/YYYY" />
```

| Prop                                       | Notes                                           |
| ------------------------------------------ | ----------------------------------------------- |
| `value` / `defaultValue` / `onValueChange` | `Dayjs` or `null`                               |
| `placeholder`                              | Defaults to the built-in `tia.date.placeholder` |

Calendar texts and week start follow `TiaProvider`'s `lang`. Fills its container width.

**Customizable:** token `cellActiveWithRangeBg`; props `size`, `variant`, `format`, `allowClear`.
