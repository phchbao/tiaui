# Testing and accessibility

## Tests

- Vitest + Testing Library. A test file sits next to its source: `TiaButton.test.tsx`.
- Every behavior change adds or updates the smallest test that would catch a regression.
- Every component tests: rendering, `className`/`style` pass-through, controlled vs uncontrolled (if it holds a value), and keyboard use (if interactive).
- `@tiaui/config` logic is pure and tested with plain unit tests (no React).
- Export is tested by unzipping in memory and checking the contents, plus a round trip: the exported config renders the same in the viewer.
- Query by role and accessible name (`getByRole('button', { name: 'Save' })`), not by class names.

## Accessibility

Follow Vercel's Web Interface Guidelines (<https://github.com/vercel-labs/web-interface-guidelines>). In short:

- Everything works with the keyboard, and focus is always visible.
- Every control has an accessible name. Icon-only buttons need `aria-label`.
- Use a Popover rather than a Tooltip for content that scrolls or has clickable items.
- Do not convey meaning by color alone. Keep the default contrast of Ant Design tokens.
- Hover or loading states must not shift the layout.
