# TiaTree

```tsx
<TiaTree treeData={categories} defaultExpandAll selectedKey={key} onSelectedKeyChange={setKey} />
```

| Prop                                                         | Notes                                 |
| ------------------------------------------------------------ | ------------------------------------- |
| `treeData`                                                   | `{ key, title, children? }[]`         |
| `selectedKey` / `defaultSelectedKey` / `onSelectedKeyChange` | Single selection; `null` when cleared |
| `showLine`, `defaultExpandAll`                               | Booleans                              |

**Customizable:** token `nodeSelectedBg`; props `showLine`, `defaultExpandAll`.
