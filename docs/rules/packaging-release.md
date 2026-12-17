# Packaging and release

## Package output

- tsup builds ESM (`.js`) + CJS (`.cjs`) + types (`.d.ts`, `.d.cts`).
- Peer dependencies (never bundled): `react`, `react-dom` (`^18 || ^19`), `antd` (`^6`), `@ant-design/icons`, `dayjs`.
- `@tiaui/ui` must not depend on any i18n library or on `@tiaui/config`.
- `"sideEffects": ["**/*.css"]`. Importing a module must not touch `document`, `window` or globals.
- Client markers: the built entry starts with `"use client"`, so Next.js server components can import it directly.
- Every path in `exports` must exist after `yarn build`. CI runs `scripts/check-exports.mjs`.

## Versions

- Semantic versioning. `@tiaui/ui` and `@tiaui/config` are released together (fixed group).
- Every package change comes with `yarn changeset`.
- Deprecate before removing: mark the API `@deprecated Use X instead.` and keep it working for at least one minor release, then remove it in a major release.

## Licenses

- The repo and packages use the MIT license.
- Allowed dependency licenses: MIT, ISC, BSD-2-Clause, BSD-3-Clause, 0BSD, Apache-2.0. CI runs `scripts/check-licenses.mjs`.
- Do not add code, assets, fonts, icons or names taken from company projects.
