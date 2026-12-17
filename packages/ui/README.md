# @tiaui/ui

`Tia*` React components on Ant Design 6, with config-driven theming and pluggable i18n.

```bash
yarn add @tiaui/ui antd @ant-design/icons dayjs
```

```tsx
import '@tiaui/ui/styles.css';
import { TiaProvider, TiaButton } from '@tiaui/ui';

<TiaProvider lang="vi" t={t}>
  <TiaButton variant="primary" label={t('order.save')} />
</TiaProvider>;
```

- `t` is your own translate function (i18next or any other). Built-in texts use `tia.*` keys and fall
  back to English/Vietnamese defaults when your `t` has no translation.
- Each component has a README next to its source and an exported allowlist of what can be customized.
- Works with React 18 and 19; every module is marked `"use client"`.

MIT licensed.
