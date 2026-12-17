# TiaSwitch

```tsx
<TiaSwitch aria-label={t('form.label.active')} checked={active} onCheckedChange={setActive} />
```

| Prop                                             | Notes                |
| ------------------------------------------------ | -------------------- |
| `checked` / `defaultChecked` / `onCheckedChange` | Boolean state        |
| `size`                                           | `default` or `small` |

Always give a switch an accessible name (`aria-label` or a visible `<label>`).

**Customizable:** token `handleBg`; prop `size`.
