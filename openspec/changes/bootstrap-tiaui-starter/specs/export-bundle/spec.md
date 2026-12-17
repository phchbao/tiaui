## Purpose

Lets users take the current customization out of the playground as a zip, either a view-only preview that opens by double-click for BA and designers, or a minimal runnable project for developers, with no server involved.

## ADDED Requirements

### Requirement: Two export types
The Export action SHALL offer two choices: "Preview" and "Project". Both SHALL be generated entirely in the browser.

#### Scenario: Offline generation
- **WHEN** the playground is already loaded and the network is disconnected
- **THEN** both export types still produce a zip

### Requirement: Preview bundle contents
The preview zip SHALL be named `tiaui-preview-<YYYYMMDD-HHmm>.zip` and SHALL contain `index.html`, `tiaui.config.json` and `SETUP.txt`.

#### Scenario: Preview zip content
- **WHEN** the user exports "Preview"
- **THEN** the zip contains exactly `index.html`, `tiaui.config.json` and `SETUP.txt`

### Requirement: Double-click viewer
The exported `index.html` SHALL open from the local file system by double-click, with no install and no network, and SHALL show the six screens with the exported customization and texts. It SHALL allow switching screens and languages, and it MUST NOT allow editing.

#### Scenario: Open from disk
- **WHEN** the user unzips the preview and double-clicks `index.html` on a computer without network
- **THEN** the screens render with the exported customization

#### Scenario: View only
- **WHEN** the viewer is open
- **THEN** no customization panel, Language editing or export action is available

### Requirement: Project bundle contents
The project zip SHALL be named `tiaui-app-<YYYYMMDD-HHmm>.zip` and SHALL contain everything in the preview bundle plus `package.json`, a minimal `src/` that applies the config, and `locales/<lang>.json` for each active language. After `yarn` and `yarn dev`, the app SHALL show the same screens and customization as the preview.

#### Scenario: Run the project
- **WHEN** a developer unzips the project, runs `yarn`, then `yarn dev`, and opens the printed URL
- **THEN** the app shows the same customization and texts as the exported preview

#### Scenario: Locale files
- **WHEN** the catalog has languages `en`, `vi` and `ko`
- **THEN** the project contains `locales/en.json`, `locales/vi.json` and `locales/ko.json`

### Requirement: Setup guide
`SETUP.txt` SHALL be plain text in English and Vietnamese. For the preview it SHALL explain how to unzip and open `index.html`. For the project it SHALL also explain how to check whether Node and Yarn are installed, how to install Yarn if it is missing, and the `yarn` and `yarn dev` steps.

#### Scenario: Yarn missing
- **WHEN** a developer reads `SETUP.txt` in a project bundle
- **THEN** it contains the command to check Yarn and the command to install it if missing

### Requirement: Save location
On browsers that support choosing a save location, Export SHALL open a save dialog so the user picks the folder and file name. On other browsers it SHALL fall back to a normal download into the default download folder. Cancelling the dialog SHALL save nothing and show no error.

#### Scenario: Choose location
- **WHEN** the user exports on a browser that supports a save dialog
- **THEN** a save dialog opens with the default zip name prefilled

#### Scenario: Cancel
- **WHEN** the user cancels the save dialog
- **THEN** no file is written and no error message is shown

#### Scenario: Unsupported browser
- **WHEN** the user exports on a browser without save-dialog support
- **THEN** the zip downloads into the default download folder
