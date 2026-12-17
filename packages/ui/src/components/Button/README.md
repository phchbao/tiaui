# TiaButton

```tsx
<TiaButton variant="primary" label={t('common.action.save')} onClick={save} />
<TiaButton aria-label={t('common.action.settings')} icon={<SettingOutlined />} />
```

| Prop      | Notes                                                              |
| --------- | ------------------------------------------------------------------ |
| `variant` | `primary`, `default` (default), `dashed`, `text`, `link`, `danger` |
| `size`    | `small`, `middle` (default), `large`                               |
| `label`   | Text; wins over `children` so customization can replace it         |

Icon-only buttons need `aria-label`. Other antd Button props (`icon`, `loading`, `htmlType`,
`classNames`, `styles`…) pass through.

**Customizable:** tokens `borderRadius`, `fontWeight`; props `variant`, `size`, `label` (catalog key).
