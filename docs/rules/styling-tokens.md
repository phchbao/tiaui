# Styling and tokens

## Sources of style

1. **Ant Design tokens**, through `ConfigProvider theme` (global, per screen, per component).
2. **`--tia-*` CSS variables** for anything antd tokens do not cover (for example `--tia-shell-sider-width`).
3. A component's **own CSS file**, only for structure such as layout and pseudo-elements.

Not allowed:

- Hex, rgb or named colors in components or screens. Use tokens (`token.colorPrimary`) or `--tia-*`.
- `!important`, global selectors, or styling another component's internal DOM.
- Importing another component's CSS file.
- Inline `style` in kit components except to apply a value passed in by the consumer.

## Class names

`tia-<component>__<part>` (BEM-like), for example `tia-shell__sider` or `tia-search-bar__actions`. Never use generic standalone class names like `active`, `title` or `row`.

## Assets

- Fonts: the system font stack only. No bundled font files.
- Icons: `@ant-design/icons` only.
- The theme is neutral by default. Never ship a company's brand color, logo, icon set or name.
