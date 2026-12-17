## Why

Teams that build business front ends keep re-creating the same UI kit (buttons, inputs, tables, modals, app shell) with diverging names, duplicated components, hard-coded text and hard-coded colors. There is no clean, openly licensed starter that a team can clone, learn from and upgrade, and that also lets non-developers (BA, designers) review and tweak the look and wording of screens without running code.

tiaui fills this gap. It is a small, well-documented React component kit with multi-language support built in, plus a web playground where sample screens can be customized and exported in one click as a preview that opens by double-click or as a project that runs with `yarn`.

## What Changes

- New public MIT-licensed monorepo `tiaui` (yarn workspaces) containing:
  - `@tiaui/ui`: a component kit on Ant Design 6. Every component is prefixed `Tia` (`TiaButton`, `TiaTable`, …), there is one component per job, and there is no business logic and no company theme, icon or font. The kit has no i18n library dependency; it takes a translate function through `TiaProvider`.
  - `@tiaui/config`: the customization config format `tiaui.config.json`, with a versioned schema, validation, sparse diffs, migrations, and a runtime that applies it.
  - `apps/playground`: a static web app with a sidebar of six sample screens (Login, Dashboard, List, Form, Detail, Guide), live preview, a customization panel (global → screen → component), a Language screen, browser autosave, and Export. It uses i18next.
  - `apps/viewer`: a read-only viewer built into a single self-contained HTML file.
  - `templates/app`: the minimal project skeleton included in the project bundle. It uses i18next and react-i18next.
- Built-in i18n: one shared text catalog. English is required and is the fallback, Vietnamese is the default, and up to two extra languages can be added (4 at most). A "Used in" column shows where each key appears.
- Export from the playground, done entirely in the browser:
  - **Preview bundle** for BA and designers: a view-only `index.html` that opens by double-click, the config file, and `SETUP.txt`.
  - **Project bundle** for developers: the preview, plus a minimal project that runs with `yarn` and `yarn dev`, plus a `SETUP.txt` that explains how to install Node and Yarn if they are missing.
- Project rules for humans and AI agents: `AGENTS.md` plus `docs/rules/` (component API, customization, styling tokens, i18n, packaging and release, testing and accessibility).
- Publishable package output in the spirit of an existing in-house UI package, without its known gaps: no import side effects, client-component directives preserved, correct dependency declarations, and every exported path exists.

## Capabilities

### New Capabilities

- `ui-components`: The `Tia*` component set and the observable API conventions every component follows.
- `theme-customization`: Three-layer customization (global → screen → component instance), restricted to an allowlist and stored in a versioned config file.
- `i18n-catalog`: The shared text catalog, language limits and fallback, key reuse, the translate-function adapter, and the Language screen with its "Used in" column.
- `playground`: The web app where users browse sample screens, preview them live, edit customization and text, and have their work autosaved in the browser.
- `export-bundle`: Browser-side generation of the preview and project bundles, save-location behavior, the double-click viewer, and the bundled setup guide.
- `package-distribution`: What consumers get when they install `@tiaui/ui` and `@tiaui/config`: module formats, peer dependencies, side-effect freedom, client-component markers, license and dependency-license policy.

### Modified Capabilities

None. This is a new repository.

## Impact

- New repository, intended for public GitHub under the MIT license. No existing code is changed.
- Runtime dependencies are limited to permissively licensed packages: React, Ant Design 6, `@ant-design/icons`, dayjs, and a small zip library. i18next and react-i18next are used only by the playground and the template, not by the kit.
- The in-house UI package and app foundation are references only. No code, theme, icon or naming is copied from them.
- Hosting the playground needs only a static host. There is no backend.
