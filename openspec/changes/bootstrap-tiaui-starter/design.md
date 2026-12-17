## Context

See proposal.md for motivation. Two internal libraries were studied as references only:

- **An existing in-house UI package**: has a working publish pipeline (tsup, changesets) and runtime brand colors through CSS variables. Its weak points are the ones tiaui must avoid: CSS exports that point to missing files, `"use client"` lost in the bundle, global `!important` overrides of Ant Design, side effects on import, several generations of the same component, hard-coded colors and English text, and no tests.
- **An existing in-house app foundation**: has strong discipline: one wrapper per control, per-component CSS, tests next to components, a shared catalog with key-ownership rules, and a design-token build. Its UI kit is not packaged, imports app-level modules, keeps two table generations, and its rules forbid user palette editing, which is the core feature here.

Constraints from the owner: write from scratch; use no theme, icon, font, name or asset that could belong to a company; keep the code small and readable; package it like the in-house UI package. The main users of the playground and export are BA and designers.

## Goals / Non-Goals

**Goals:**
- A component kit that can be read and learned from in one sitting.
- Customization stored as data (`tiaui.config.json`), so that upgrading the kit never overwrites a team's choices.
- An export that a non-developer can open without installing anything.

**Non-Goals:**
- A low-code page builder. There is no free code or CSS editing.
- Publishing to a registry from the web, or updating running apps without a rebuild.
- Importing a config file back into the playground. Autosave in the browser only (owner decision).
- Right-to-left languages, charts, ag-grid, Gantt chart, backend, authentication.

## Decisions

### D1. Ant Design 6 as the base
- **Chosen:** antd 6 with its default neutral theme, the static-CSS (zero-runtime) mode where available, and per-component imports.
- **Why:** Table, DatePicker and Tree are complete. Component tokens and semantic `classNames`/`styles` give the three customization layers almost for free. It ships locale packs for its own texts. It has the least code to own.
- **Alternatives:** Mantine 8 (lighter, with CSS modules and per-component `classNames`/`styles`, but no locale for component texts and a weaker table); shadcn/ui (lightest bundle, but the table, date picker and theme editor would all be code we own and maintain).

### D2. Name and prefix: `Tia`
- Packages are `@tiaui/ui` and `@tiaui/config`; the repo is `tiaui`; components are `TiaX`; CSS classes are `tia-<component>__<part>`; CSS variables are `--tia-*`.
- **Why:** The npm names are free and it collides with no known UI library. It means "ray of light" in Vietnamese and has no offensive or religious meaning in vi, en, ko, ja, zh or es. The logo can use nine rays to keep the owner's "9" idea.
- **Rejected:**
  - `Nai`: means "not/none" in Japanese and Hindi, and is easy to confuse with naive-ui.
  - `Nine`/`9`: `9ui` already exists as a React library, `nine-ui` is taken on npm, and a JS identifier cannot start with a digit.
  - `T`: clashes with the TypeScript generic convention `TProps`, with Delphi, with TDesign and with Toast UI.

### D3. Repository layout: yarn classic workspaces
```
tiaui/
├─ packages/ui/          @tiaui/ui: Tia* components + TiaProvider
├─ packages/config/      @tiaui/config: schema, validate, migrate, apply, usedIn index
├─ apps/screens/         the six sample screens (shared by playground, viewer, template)
├─ apps/playground/      Vite static site: sidebar, preview, panel, Language, Export
├─ apps/viewer/          Vite build → one self-contained index.html (read-only)
├─ templates/app/        minimal project skeleton for the project bundle
├─ docs/rules/           six rule files (D10)
├─ AGENTS.md  LICENSE (MIT)  README.md
```
- **Why:** Each package can be read on its own, and the playground, viewer and template render the same screen code the way a consumer would.
- Yarn classic (1.x) is used because the exported guide then only needs `npm i -g yarn`.

### D4. Three-layer customization on Ant Design primitives
```
Layer 1  Global     ConfigProvider theme.token (+ --tia-* CSS variables)
Layer 2  Screen     nested ConfigProvider: theme.components.<X> + semantic classNames/styles
Layer 3  Instance   allowlisted props, addressed by a stable instance id in each sample screen
```
- Each component exports an allowlist descriptor (`{ tokens, props }`) with control types (color, size, enum, key-picker). The panel builds its controls from these descriptors.
- The config stores only diffs from defaults; `schemaVersion` plus a migration chain handles old configs. Validation returns errors (block loading) and warnings (unknown keys are ignored).
- **Alternative:** free CSS editing. Rejected because it breaks upgrades and lets the config grow without limit.

### D5. i18n: the kit takes an adapter; playground and template use i18next
- `TiaProvider` takes `{ lang, t }`. The kit has no i18n dependency. It holds about 15 built-in `tia.*` keys with `en` and `vi` defaults, used when the host gives no value. The antd locale follows `lang`.
- The playground and the template use i18next + react-i18next, configured in about 20 lines: static JSON resources, no backend plugin, no Suspense. i18next is the most used option (about 41M weekly npm downloads), and its JSON format is read directly by translation platforms. Catalog edits in the playground are applied at runtime.
- Catalog shape in the config: `languages` (2 to 4, `en` required) and `messages: { key: { en, vi, … } }`. Keys are `<group>.<type>.<meaning>` with no screen names.
- **Used in** is computed by `@tiaui/config` from the screens' instance ids and the config's key references. The UI shows 2 chips plus `+N`, which opens a click-triggered antd **Popover** (not a Tooltip, because the list scrolls and its items are clickable) with a filter, grouping by screen, and a list capped at about 240px high. Clicking an item navigates the preview and highlights the instance. Keys used by every instance of a component collapse to "All <Component> (<count>)".
- **Alternatives:** Lingui and Paraglide compile messages at build time, which conflicts with editing them at runtime. A custom-only i18n for the whole repo would be lighter but unfamiliar to people who clone it.

### D6. Export entirely in the browser
- fflate builds the zip on the client.
- On Chrome and Edge, `showSaveFilePicker` lets the user choose the save location; cancelling (`AbortError`) is silent. Other browsers use an anchor download.
- **Preview bundle:** `index.html`, `tiaui.config.json`, `SETUP.txt`.
- **Project bundle:** the preview contents plus `package.json`, a minimal `src/` and `locales/<lang>.json`.
- `SETUP.txt` is a single plain-text file, written in English then Vietnamese.

### D7. Single-file viewer for double-click preview
- `apps/viewer` is built with vite-plugin-singlefile into one HTML file with JS and CSS inlined. The playground fetches this file once (it is cached) and writes the config into `<script type="application/json" id="tiaui-config">` at export time.
- **Why:** Browsers block ES modules and `fetch` on `file://`, so a normal multi-file build would show a blank page.
- The viewer is read-only: screen navigation and a language switch only.

### D8. Package output
- tsup builds ESM + CJS + `.d.ts`, with client directives preserved (a banner or preserve-directives plugin).
- Peers: `react ^18 || ^19`, `antd ^6`, `@ant-design/icons`, `dayjs`.
- `"sideEffects": ["**/*.css"]`.
- CI includes an exports-path check (pack, then resolve every export) and a license check.
- changesets handle versioning, with a deprecation policy of at least one minor release before removal.

### D9. Styling
- Only antd tokens and `--tia-*` variables. No hex colors in components, no `!important`, no global selectors.
- At most one CSS file per component, kept next to it.
- System font stack and `@ant-design/icons` only.

### D10. Rules (approved)
`AGENTS.md` is short: it lists the stack and the invariants, and links to Ant Design's "for agents" and `llms` docs. The rule files are `docs/rules/component-api.md`, `customization.md`, `styling-tokens.md`, `i18n.md`, `packaging-release.md` and `testing-a11y.md`. Their content follows D2, D4, D5, D8 and D9, plus: functions of 20 lines or fewer, no `any`, no `else` after `return`, a minimal prop surface, enum variants, and Web Interface Guidelines for accessibility.

### D11. Persistence and hosting
- The playground autosaves the config to `localStorage` under one versioned key, with debouncing. "Reset all" asks for confirmation and then clears it.
- Hosting is static. Vercel Hobby is excluded because its terms allow only personal, non-commercial use. GitHub Pages or Cloudflare Pages are the candidates. Export costs no bandwidth.

## Risks / Trade-offs

- [antd bundle size] → Per-component imports, external peers, and a bundle-size report in CI.
- [The single-file viewer is about 1 to 1.5 MB] → Acceptable for a preview. It is built once per release and cached by the playground.
- [Autosave only: work is lost if the browser cache is cleared or the user switches machines] → This is the owner's accepted trade-off. The UI states it near the Export button, and the project bundle still carries the config for developers.
- [Allowlists may feel restrictive] → Allowlists are data in each component and can grow release by release without schema breaks.
- [The catalog grows with ad-hoc keys] → Meaning-based key rules, Used in, the duplicate-meaning filter, and deleting unused keys.
- [Save-location choice only works in Chromium] → Documented in `SETUP.txt` and in the playground, with a fallback download.
- [Config schema changes break old exports] → `schemaVersion` and migrations with tests.

## Migration Plan

Not applicable. This is a new repository with no consumers yet.

## Open Questions

- Final hosting: GitHub Pages or Cloudflare Pages. It does not affect the build.
- Logo artwork (nine rays).
