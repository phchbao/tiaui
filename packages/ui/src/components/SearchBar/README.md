# TiaSearchBar

```tsx
<TiaSearchBar onSearch={search} onReset={reset}>
  <TiaInput aria-label={t('order.filter.keyword')} value={keyword} onValueChange={setKeyword} />
  <TiaRangePicker value={range} onValueChange={setRange} />
</TiaSearchBar>
```

| Prop                         | Notes                                               |
| ---------------------------- | --------------------------------------------------- |
| `onSearch`                   | Search button and Enter in any field                |
| `onReset`                    | Shows the reset button when given                   |
| `submitLabel` / `resetLabel` | Default to `tia.search.submit` / `tia.search.reset` |
| `classNames` / `styles`      | Per part: `fields`, `actions`                       |

Renders a `<form role="search">`, so Enter works without key handlers.

**Customizable:** props `submitLabel`, `resetLabel`.
