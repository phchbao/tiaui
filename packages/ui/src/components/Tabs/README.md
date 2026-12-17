# TiaTabs

```tsx
<TiaTabs items={[{ key: 'general', label: t('order.tab.general'), children: <General /> }]} />
```

| Prop                                                   | Notes                        |
| ------------------------------------------------------ | ---------------------------- |
| `items`                                                | `{ key, label, children }[]` |
| `activeKey` / `defaultActiveKey` / `onActiveKeyChange` | Defaults to the first item   |
| `look`                                                 | `line` or `card`             |
| `size`                                                 | `small`, `middle` or `large` |

Arrow keys move between tabs.

**Customizable:** tokens `inkBarColor`, `itemSelectedColor`; props `size`, `look`.
