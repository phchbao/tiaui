# TiaProgress

```tsx
<TiaProgress percent={job.percent} />
<TiaProgress look="circle" size="small" percent={72} status="success" />
```

| Prop      | Notes                                                                 |
| --------- | --------------------------------------------------------------------- |
| `percent` | Number or numeric string, clamped to 0–100; missing/invalid shows `—` |
| `look`    | `line` or `circle`                                                    |
| `size`    | `default` or `small`                                                  |
| `status`  | `normal`, `active`, `success`, `error`                                |

**Customizable:** tokens `defaultColor`, `remainingColor`; props `look`, `size`, `showInfo`.
