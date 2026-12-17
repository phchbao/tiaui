## Purpose

Gives BA, designers and developers a web app to browse sample screens built with the kit, preview them live, and edit their customization and text without running code.

## ADDED Requirements

### Requirement: Sample screens
The playground sidebar SHALL list, under "Example screens", these sample screens: Login, Dashboard, Order list (search bar + table), Order form (data entry), Order detail (with modal and drawer), and Guide. Each screen page SHALL list the `Tia*` components it is built with, each linking to that component's page. Together the screens SHALL use every component in the kit at least once.

#### Scenario: Navigate screens
- **WHEN** the user selects "Order form" in the sidebar
- **THEN** the page shows the Order form screen, the components it uses, and the sidebar marks it active

#### Scenario: Full component coverage
- **WHEN** all six screens are rendered
- **THEN** every exported `Tia*` component appears in at least one of them

### Requirement: Component catalog
The sidebar SHALL start with a "Start here" page for designers, BA and developers, then list every kit component by its code name (for example `TiaTable`), grouped by purpose (Layout, Actions, Data entry, Data display, Feedback). Each component page SHALL show a live demo, the import line and usage code, a props table, the settings that can be changed without code, and the example screens that use it.

#### Scenario: Open a component page
- **WHEN** the user selects "TiaTable" in the sidebar
- **THEN** the page shows a live table demo, `import { TiaTable } from '@tiaui/ui'`, the props table, and links to the screens that use a table

#### Scenario: Pick a component in a page
- **WHEN** the user turns on "Pick a component" and hovers an element
- **THEN** a label shows its component name and `tiaId`, and clicking it opens its settings without triggering the element

### Requirement: Playground interface language
The playground's own interface (sidebar, pages, panel, Languages screen, export menu) SHALL be available in every supported language (en, vi, ko, ja, zh, th, id, fr, de, es), chosen from one language selector in the top bar. The same choice SHALL set the language of demos and example screens; when the config catalog has no translation for that language, demo texts SHALL fall back to English with a visible notice. Code samples and prop descriptions taken from component READMEs MAY stay in English.

#### Scenario: Switch the interface to Korean
- **WHEN** the user picks "ko · 한국어" in the top bar
- **THEN** the sidebar, page headings and panel labels show Korean, and a notice says demo texts are still English

#### Scenario: Every setting has a label
- **WHEN** a component allowlist gains a token or prop
- **THEN** a test fails until that setting has a label in every interface language

### Requirement: Live preview
Every change made in the customization panel or on the Language screen SHALL be reflected in the preview without a page reload.

#### Scenario: Token change
- **WHEN** the user changes the global primary color
- **THEN** the preview updates immediately

### Requirement: Customization panel
The panel SHALL offer three tabs: whole app (global), the current screen or component kind, and the picked element. Its controls SHALL be generated from the components' allowlists, labeled in plain words with the code name beside them, and SHALL show the inherited default value. Each changed value SHALL have a reset action. Selecting a component in the preview SHALL open that component's settings in the Component tab.

#### Scenario: Select a component
- **WHEN** the user selects a table in the List screen preview
- **THEN** the Component tab opens showing only that table's allowlisted settings

#### Scenario: Reset one value
- **WHEN** the user activates reset on a changed value
- **THEN** the value returns to the wider layer's value and the preview updates

### Requirement: Preview language switch
The playground SHALL let the user switch the preview among the catalog's active languages.

#### Scenario: Switch to Vietnamese
- **WHEN** the user selects `vi`
- **THEN** all texts and date formats in the preview are shown in Vietnamese

### Requirement: Browser autosave
The playground SHALL save the current config in the browser automatically after each change and SHALL restore it on the next visit in the same browser. It SHALL offer a "Reset all" action that, after confirmation, clears the saved config. The playground does not offer importing a config file.

#### Scenario: Restore on revisit
- **WHEN** the user changes a value, closes the tab, and opens the playground again in the same browser
- **THEN** the change is still applied

#### Scenario: Reset all
- **WHEN** the user confirms "Reset all"
- **THEN** the config returns to defaults and the saved copy is cleared

### Requirement: Static hosting
The playground SHALL work as static files with no server-side code.

#### Scenario: Served from a static host
- **WHEN** the built playground is served by any static file host over HTTPS
- **THEN** every feature works, including export
