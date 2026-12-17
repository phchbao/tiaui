# TiaNumber

```tsx
<TiaNumber min={0} value={qty} onValueChange={setQty} />
```

| Prop                                       | Notes                         |
| ------------------------------------------ | ----------------------------- |
| `value` / `defaultValue` / `onValueChange` | `number` or `null` when empty |
| `size`, `variant`                          | As TiaInput                   |

Fills its container width. `min`, `max`, `step`, `precision`, `formatter` pass through.

**Customizable:** token `activeBorderColor` (antd `InputNumber`); props `size`, `variant`, `controls`,
`placeholder` (catalog key).
