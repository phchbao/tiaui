# TiaInput

```tsx
<TiaInput placeholder={t('form.placeholder.email')} value={email} onValueChange={setEmail} />
<TiaInput secret aria-label={t('auth.field.password')} />
```

| Prop                                       | Notes                                     |
| ------------------------------------------ | ----------------------------------------- |
| `value` / `defaultValue` / `onValueChange` | String value (controlled or uncontrolled) |
| `secret`                                   | Password field                            |
| `size`, `variant`                          | `outlined` / `filled` / `borderless`      |

Other antd Input props (`prefix`, `allowClear`, `maxLength`, `onPressEnter`…) pass through.

**Customizable:** tokens `activeBorderColor`, `paddingInline`; props `size`, `variant`, `allowClear`,
`placeholder` (catalog key).
