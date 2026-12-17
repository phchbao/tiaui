# TiaConfirmModal

```tsx
<TiaConfirmModal open={asking} onOpenChange={setAsking} onConfirm={deleteRows} tone="danger">
  {t('order.delete.question', { n: selected.length })}
</TiaConfirmModal>
```

| Prop                           | Notes                                            |
| ------------------------------ | ------------------------------------------------ |
| `open` / `onOpenChange`        | Controlled only                                  |
| `onConfirm`                    | May return a promise; the dialog closes after it |
| `title`                        | Defaults to `tia.confirm.title`                  |
| `tone`                         | `danger` for destructive actions                 |
| `confirmLabel` / `cancelLabel` | Default to `tia.modal.ok` / `tia.modal.cancel`   |

**Customizable:** props `tone`, `title`.
