# useTiaToast

```tsx
const toast = useTiaToast();
toast.success(t('common.saved'));
```

| Method          | Notes                                 |
| --------------- | ------------------------------------- |
| `success(text)` | After an action succeeded, e.g. saved |
| `info(text)`    | Neutral information                   |
| `warning(text)` | Something needs attention             |
| `error(text)`   | An action failed                      |

Call the hook inside `TiaProvider`. Pass translated text; the toast has no built-in texts.

**Customizable:** token `contentBg` (Ant Design `Message`).
