# TiaAppShell

Application frame: a collapsible sider menu, a header with breadcrumb and extra slot, and a content area.

```tsx
<TiaAppShell
  brand="My app"
  menuItems={[{ key: 'list', label: t('nav.menu.list'), icon: <TableOutlined /> }]}
  selectedKey={screen}
  onSelectedKeyChange={setScreen}
  breadcrumb={[t('nav.menu.dashboard'), t('nav.menu.list')]}
>
  {page}
</TiaAppShell>
```

| Prop                                                         | Notes                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------- |
| `selectedKey` / `defaultSelectedKey` / `onSelectedKeyChange` | Active menu item                                        |
| `collapsed` / `defaultCollapsed` / `onCollapsedChange`       | Sider state; toggle button is labelled by `tia.shell.*` |
| `siderTheme`                                                 | `light` (default) or `dark`                             |
| `classNames` / `styles`                                      | Parts: `sider`, `header`, `content`                     |

**Customizable:** tokens `siderBg`, `headerBg`, `headerHeight` (antd `Layout`); prop `siderTheme`.
