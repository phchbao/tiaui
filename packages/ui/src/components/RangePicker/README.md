# TiaRangePicker

```tsx
<TiaRangePicker value={range} onValueChange={setRange} />
```

| Prop                                       | Notes                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------- |
| `value` / `defaultValue` / `onValueChange` | `[start, end]` (each `Dayjs` or `null`) or `null`                     |
| `placeholder`                              | Defaults to `tia.range.startPlaceholder` / `tia.range.endPlaceholder` |

**Customizable:** token `cellActiveWithRangeBg` (antd `DatePicker`); props `size`, `variant`, `format`, `allowClear`.
