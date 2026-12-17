# TiaDrawer

```tsx
<TiaDrawer title={t('order.detail.title')} open={open} onOpenChange={setOpen}>
  <OrderDetail id={id} />
</TiaDrawer>
```

| Prop                                    | Notes                                      |
| --------------------------------------- | ------------------------------------------ |
| `open` / `defaultOpen` / `onOpenChange` | Escape and the close button close it       |
| `size`                                  | Width in px (height for top/bottom)        |
| `placement`                             | `right` (default), `left`, `top`, `bottom` |

**Customizable:** token `colorBgElevated`; props `size`, `placement`.
