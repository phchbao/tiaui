# TiaTag

```tsx
<TiaTag status="success" label={t('order.status.approved')} />
```

| Prop      | Notes                                            |
| --------- | ------------------------------------------------ |
| `status`  | `default`, `success`, `info`, `warning`, `error` |
| `label`   | Text; wins over `children`                       |
| `variant` | `filled`, `solid` or `outlined`                  |

Always show text with the color; color alone is not accessible.

**Customizable:** token `borderRadiusSM`; props `status`, `variant`, `label`.
