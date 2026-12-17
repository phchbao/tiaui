## 1. Repository setup

- [x] 1.1 Initialize git, root `package.json` with yarn classic workspaces (`packages/*`, `apps/*`, `templates/*`), `.gitignore`, `.editorconfig`, Node LTS in `.nvmrc`
- [x] 1.2 Add `LICENSE` (MIT) and a short `README.md` (what tiaui is, quick start, links to docs)
- [x] 1.3 Add shared TypeScript strict config, ESLint (no `any`, react-hooks) and Prettier
- [x] 1.4 Add vitest + Testing Library setup shared by packages
- [x] 1.5 Add changesets config (base branch `main`, public access)

## 2. Rules and agent guide

- [x] 2.1 Write `AGENTS.md` (stack, invariants, links to rule files and Ant Design for-agents/llms docs)
- [x] 2.2 Write `docs/rules/component-api.md` (prefix, one component per job, value/defaultValue/onXChange, pass-through, enums, minimal props, code-quality limits)
- [x] 2.3 Write `docs/rules/customization.md` (three layers, allowlists, sparse diffs, schemaVersion and migrations, no free text or CSS)
- [x] 2.4 Write `docs/rules/styling-tokens.md` (tokens and `--tia-*` only, one CSS file per component, `tia-<component>__<part>`, no `!important` or globals, no company assets)
- [x] 2.5 Write `docs/rules/i18n.md` (key naming, reuse first, en+vi required, max 4 languages, `tia.*` protection, adapter)
- [x] 2.6 Write `docs/rules/packaging-release.md` and `docs/rules/testing-a11y.md`

## 3. @tiaui/config

- [x] 3.1 Define the config types and JSON Schema (`schemaVersion`, `global`, `screens`, `instances`, `languages`, `messages`)
- [x] 3.2 Implement `validateConfig` (errors block loading; unknown allowlist keys produce warnings)
- [x] 3.3 Implement the migration chain and `loadConfig` (migrate older versions, reject newer or invalid ones, keep the previous state on failure)
- [x] 3.4 Implement sparse helpers: set a value, reset a value to its default (removes the entry), diff against defaults
- [x] 3.5 Implement layer resolution (instance → screen → global → kit default)
- [x] 3.6 Implement the `usedIn` index (key → places as screen/component/instance, "All <Component>" collapsing, unused detection)
- [x] 3.7 Implement catalog helpers: language limits (2 to 4, `en` locked), en fallback, missing-translation and duplicate-meaning queries
- [x] 3.8 Unit tests for 3.2 to 3.7

## 4. @tiaui/ui foundation

- [x] 4.1 Create `TiaProvider` (`lang`, `t`, theme from config; antd ConfigProvider and locale sync; built-in `tia.*` en/vi defaults)
- [x] 4.2 Create `TiaScreenScope` (nested ConfigProvider for layer 2) and the instance-override hook for layer 3
- [x] 4.3 Define the allowlist descriptor type and the `--tia-*` CSS variable mapping from tokens
- [x] 4.4 Configure the tsup build (ESM + CJS + d.ts, client directives preserved, peers external, `sideEffects: ["**/*.css"]`)

## 5. @tiaui/ui components

- [x] 5.1 Layout: TiaAppShell (sidebar, header, breadcrumb) and TiaCard, each with allowlist, README and tests
- [x] 5.2 Actions and inputs: TiaButton, TiaInput, TiaNumber, TiaSelect, each with allowlist, README and tests
- [x] 5.3 Date and choice: TiaDatePicker, TiaRangePicker, TiaCheckbox, TiaRadio, TiaSwitch, each with allowlist, README and tests
- [x] 5.4 Data: TiaTable (pagination optional, built-in texts via `tia.*`), TiaSearchBar, TiaTabs, TiaTree, TiaTag, TiaProgress, each with allowlist, README and tests
- [x] 5.5 Feedback: TiaModal, TiaConfirmModal, TiaDrawer, Toast (hook), TiaEmpty, TiaSpin, each with allowlist, README and tests
- [x] 5.6 Shared tests: className/style/semantic classNames pass-through, controlled vs uncontrolled, no hard-coded text (scanner), keyboard and focus for interactive components
- [x] 5.7 Index exports and a check that every listed component is exported

## 6. Sample screens (apps/screens)

- [x] 6.1 Login screen (Card, Input, Checkbox, Button)
- [x] 6.2 Dashboard screen (Card, Progress, Tag, Table without pagination)
- [x] 6.3 List screen (SearchBar, Table, Tabs, Toast, Empty, Spin)
- [x] 6.4 Form screen (Input, Number, Select, DatePicker, RangePicker, Radio, Switch, Checkbox)
- [x] 6.5 Detail screen (Tree, Tag, Modal, ConfirmModal, Drawer)
- [x] 6.6 Guide screen (how to customize, Language screen, export, upgrade)
- [x] 6.7 Give every component instance a stable instance id and use catalog keys for every label; add a test that all `Tia*` components appear across the screens

## 7. Playground

- [x] 7.1 Scaffold the Vite app with i18next (static resources, about 20-line setup) wired to `TiaProvider`
- [x] 7.2 Sidebar with the six screens and live preview; preview language switch
- [x] 7.3 Customization panel (Global / Screen / Component tabs generated from allowlists, per-value reset, select-in-preview opens the Component tab)
- [x] 7.4 Key picker control (choose an existing key or create one requiring en+vi; no free text)
- [x] 7.5 Language screen: Key, Used in, language columns, actions; search; missing and duplicate-meaning filters; add or remove languages within limits; `tia.*` protection; delete unused keys
- [x] 7.6 Used in cell: 2 chips + `+N` Popover (grouped, filter, scroll about 240px), jump-to-instance with highlight
- [x] 7.7 Browser autosave (debounced, versioned localStorage key), restore on load, "Reset all" with confirmation, and a notice about autosave limits
- [x] 7.8 Component tests for the panel, Language screen and Used in

## 8. Viewer and export

- [x] 8.1 Build `apps/viewer` as a single self-contained HTML file (read-only: screens and language switch) that reads `#tiaui-config`
- [x] 8.2 Write `SETUP.txt` templates (EN then VI) for preview and project, including Node/Yarn check and `npm i -g yarn`
- [x] 8.3 Create `templates/app` (package.json, minimal `src/` with i18next and TiaProvider applying the config, locales loader)
- [x] 8.4 Implement the preview export (inject the config into the cached viewer HTML, zip with fflate, name `tiaui-preview-<YYYYMMDD-HHmm>.zip`)
- [x] 8.5 Implement the project export (preview contents + template + `locales/<lang>.json`, name `tiaui-app-<YYYYMMDD-HHmm>.zip`)
- [x] 8.6 Implement save: `showSaveFilePicker` with silent cancel, anchor-download fallback
- [x] 8.7 Tests: zip contents per type, config round-trip (exported config renders the same in the viewer), locale files per language

## 9. Release and CI

- [x] 9.1 CI workflow: lint, typecheck, test, build all packages and apps
- [x] 9.2 Exports-path check (pack, then resolve every export entry) and a no-side-effect import test
- [x] 9.3 License check limited to MIT/ISC/BSD/Apache-2.0
- [x] 9.4 Smoke test that `@tiaui/ui` renders in a React 18 app and in a Next.js App Router server page
- [x] 9.5 Playground deploy workflow for static hosting (target to be chosen between GitHub Pages and Cloudflare Pages)
- [ ] 9.6 Manual check: unzip the preview, double-click `index.html` offline; unzip the project, run `yarn` and `yarn dev`

## 10. Playground clarity pass

- [x] 10.1 Component catalog: sidebar by `Tia*` name grouped by purpose, "Start here" page, per-component page (demo, import + usage, props, no-code settings, used-in screens) driven by component READMEs
- [x] 10.2 Example screen pages list the components they are built with; clearer screen names (Order list / Order form / Order detail)
- [x] 10.3 Panel: plain-word labels with code names, inherited defaults shown, pick hover label `TiaX · tiaId`, picking does not trigger the element
- [x] 10.4 Visual fixes: search bar fields can no longer overlap, light shell header, full-height layout, equal KPI card heights
- [x] 10.5 Tests: every component has a doc page with usage and props; navigation, pick and Used-in jump flows
- [x] 10.6 Interface language: playground texts in all 10 supported languages via its own i18next instance, one language selector driving interface and demos (English fallback notice), antd locale follows; tests for key/placeholder completeness and setting labels
- [x] 10.7 Sidebar search and high-contrast navigation (neutral tool surfaces, solid selected item); sortable table columns in the list screen and the TiaTable demo
- [x] 10.8 Rule pass: every function body at most 20 lines (kit, screens, playground, viewer, scripts), no hard-coded colors or text, release workflow (changesets, npm provenance, skipped until NPM_TOKEN exists)
