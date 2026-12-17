## Purpose

Defines what consumers get when they install the published tiaui packages, so the kit can be used safely in both plain React apps and server-rendering frameworks, under a permissive license.

## ADDED Requirements

### Requirement: Module formats and types
`@tiaui/ui` and `@tiaui/config` SHALL each publish ES module and CommonJS builds with TypeScript declarations. Every path declared in a package's exports MUST exist in the published package.

#### Scenario: Both module systems
- **WHEN** a consumer imports `@tiaui/ui` with `import` and with `require`
- **THEN** both resolve and expose the same named exports with types

#### Scenario: Export paths exist
- **WHEN** the release check resolves every path in the package's exports map
- **THEN** each path resolves to a file in the packed package

### Requirement: Peer dependencies
The kit SHALL declare React (versions 18 and 19), Ant Design 6, its icon set and its date library as peer dependencies and MUST NOT bundle them. The kit MUST NOT depend on any i18n library.

#### Scenario: React 18 and 19
- **WHEN** the kit is installed in an app using React 18 and in an app using React 19
- **THEN** it installs without peer-dependency errors and renders in both

### Requirement: No import side effects
Importing any module of the kit MUST NOT run code that changes global state, such as injecting styles into the document or touching globals. Only CSS files SHALL be marked as having side effects.

#### Scenario: Import does nothing
- **WHEN** a consumer imports `TiaButton` without rendering it
- **THEN** no style element is added to the document and no global is modified

### Requirement: Server-rendering compatibility
Interactive components SHALL carry client-component markers in the published output, so that a server-rendering framework can import them from server code without wrapper files.

#### Scenario: Imported from server code
- **WHEN** a Next.js App Router server component renders `TiaButton`
- **THEN** the page builds and renders without "use client" wrapper files in the app

### Requirement: License and dependency licenses
The repository and packages SHALL be released under the MIT license. Every runtime and peer dependency SHALL have an MIT, ISC, BSD or Apache-2.0 license, and a release check MUST fail when a dependency has any other license.

#### Scenario: Disallowed license
- **WHEN** a dependency with a license outside the allowed set is added
- **THEN** the license check fails and names the dependency

### Requirement: Versioning and deprecation
Releases SHALL follow semantic versioning. Removing or renaming a public API SHALL be preceded by at least one minor release in which the API still works and is marked deprecated, with a message that names its replacement.

#### Scenario: Deprecated API still works
- **WHEN** a consumer uses an API marked deprecated in the current minor version
- **THEN** it keeps working, and its type declaration shows a deprecation notice that names the replacement
