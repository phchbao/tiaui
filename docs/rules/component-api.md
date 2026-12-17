# Component API

## Naming and scope

- Every component is `Tia<Name>` and lives in `packages/ui/src/components/<Name>/`:
  `Tia<Name>.tsx`, optional `Tia<Name>.css`, `Tia<Name>.test.tsx` and `README.md`.
- There is one component per job. Before adding one, check whether an existing component can gain a prop.
- A component belongs in the kit only if at least two screens can use it. Otherwise keep it in the screen.
- No business logic, data fetching or routing inside the kit.

## Props

| Concern        | Rule                                                                   |
| -------------- | ---------------------------------------------------------------------- |
| Values         | `value` (controlled) + `defaultValue` (uncontrolled) + `onValueChange` |
| Other state    | Same trio: `open`/`defaultOpen`/`onOpenChange`, `page`/`onPageChange`  |
| Events         | Noun before verb: `onPageChange`, never `onChangePage`                 |
| Variants       | Enums: `variant="danger"`, `size="small"`; no `danger` boolean         |
| Styling        | `className`, `style`, semantic `classNames` / `styles` per named part  |
| Unknown props  | Forwarded to the root element (`...rest`)                              |
| Config hook-in | `tiaId` (stable instance id) for per-instance overrides                |
| Text           | Pass already-translated strings; built-in texts use `tia.*` keys       |

Keep the prop surface minimal. Adding a prop later is easy; removing one is a breaking change.

## Code

- Functions should be 20 lines or fewer, with at most 2 levels of nesting. Use guard clauses, and no `else` after `return`.
- No `any` and no non-null `!`. Prefer `interface` for object shapes.
- No wrapper that only forwards to one other function. No speculative abstractions.
- Every component exports its allowlist (see `customization.md`) and documents its parts in `README.md`.

```tsx
// Good
<TiaButton variant="danger" size="small" onClick={remove}>{t('common.action.delete')}</TiaButton>

// Bad: boolean variant, hard-coded text
<TiaButton danger small>Delete</TiaButton>
```
