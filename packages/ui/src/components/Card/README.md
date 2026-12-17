# TiaCard

Content container with an optional title and extra actions.

```tsx
<TiaCard title={t('dashboard.card.orders')} extra={<TiaButton label={t('common.action.view')} />}>
  …
</TiaCard>
```

| Prop                    | Notes                                                      |
| ----------------------- | ---------------------------------------------------------- |
| `size`                  | `default` or `small`                                       |
| `variant`               | `outlined` (default) or `borderless`                       |
| `classNames` / `styles` | antd semantic parts: `header`, `body`, `title`, `extra`, … |

**Customizable:** tokens `headerBg`, `bodyPadding`; props `size`, `variant`, `title` (catalog key).
