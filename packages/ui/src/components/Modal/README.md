# TiaModal

```tsx
<TiaModal title={t('order.edit.title')} open={open} onOpenChange={setOpen} onOk={save}>
  <OrderForm />
</TiaModal>
```

| Prop                                    | Notes                                               |
| --------------------------------------- | --------------------------------------------------- |
| `open` / `defaultOpen` / `onOpenChange` | Escape, close and Cancel call `onOpenChange(false)` |
| `okLabel` / `cancelLabel`               | Default to `tia.modal.ok` / `tia.modal.cancel`      |
| `onOk`, `footer`, `width`, `centered`   | As in Ant Design                                    |

Focus moves into the dialog on open and returns to the trigger on close.

**Customizable:** tokens `titleFontSize`, `contentBg`; props `width`, `centered`.
