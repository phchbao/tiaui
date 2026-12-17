## Purpose

Provides one shared, reusable text catalog for all screens and components, with a small fixed set of languages, an English fallback, and a Language screen that shows where each text key is used.

## ADDED Requirements

### Requirement: Language set
The catalog SHALL contain between 2 and 4 languages. English (`en`) MUST always be present, and Vietnamese (`vi`) SHALL be present by default. At most two extra languages can be added, chosen from languages that have built-in locale data for dates and pagination. Right-to-left languages are not offered.

#### Scenario: Fifth language is refused
- **WHEN** a user tries to add a language while the catalog already has 4
- **THEN** the add action is disabled and a message states the 4-language limit

#### Scenario: English cannot be removed
- **WHEN** a user tries to remove `en`
- **THEN** the remove action is unavailable for `en`

### Requirement: English fallback
When a key has no value in the active language, the English value SHALL be shown. When the key itself is missing, the key name SHALL be shown.

#### Scenario: Missing translation
- **WHEN** the active language is `ko` and key `common.msg.noData` has no `ko` value
- **THEN** its `en` value is shown

### Requirement: Keys describe meaning and are reused
Keys SHALL be named `<group>.<type>.<meaning>` and MUST NOT contain a screen name. The customization panel SHALL let users pick an existing key or create a new one; it MUST NOT accept free text for a component's label. A new key MUST have values for `en` and `vi` before it can be saved.

#### Scenario: Label is chosen by key
- **WHEN** a user edits the label of a button in the customization panel
- **THEN** they pick an existing key or create a new key, and cannot type a literal label

#### Scenario: New key needs en and vi
- **WHEN** a user creates a key with only an `en` value
- **THEN** saving is blocked until a `vi` value is provided

### Requirement: Built-in component keys
Keys in the `tia.*` group SHALL hold the kit's built-in texts. Their translations can be edited, but the keys MUST NOT be deleted or renamed.

#### Scenario: Built-in key is protected
- **WHEN** a user opens a `tia.*` key on the Language screen
- **THEN** the values are editable and the delete and rename actions are unavailable

### Requirement: Translate-function adapter
The kit SHALL take the active language and a translate function `t(key, params)` from its provider, and SHALL work with any i18n library that can supply such a function. Interpolation of `{name}` parameters SHALL be supported. The kit's date and pagination locale SHALL follow the active language.

#### Scenario: Adapter from another library
- **WHEN** an application passes its own `t` function and language `vi` to the provider
- **THEN** components show texts returned by that function, and dates use Vietnamese locale

#### Scenario: Interpolation
- **WHEN** key `tia.table.total` has value "Total {n}" and is rendered with `{ n: 5 }`
- **THEN** the text shown is "Total 5"

### Requirement: Language screen
The playground SHALL have a Language screen with one row per key and columns: Key, Used in, one column per active language, and actions. It SHALL offer a search box and filters for "missing translation" and "duplicate meaning" (two keys with the same `en` value).

#### Scenario: Missing filter
- **WHEN** the user selects the "missing translation" filter
- **THEN** only keys lacking a value in at least one active language are listed, and the missing cells are marked

#### Scenario: Duplicate meaning filter
- **WHEN** two keys share the same `en` value and the user selects "duplicate meaning"
- **THEN** both keys are listed together

### Requirement: Used in column
The "Used in" column SHALL be computed from the current config and SHALL list each place as `Screen › Component`. It SHALL show at most 2 places inline and collapse the rest into a `+N` control. Activating `+N` SHALL open a click-triggered panel, grouped by screen, with a filter box and a vertically scrolling list. Activating a place SHALL open that screen in the preview and highlight that component. A key that is used by every instance of a component SHALL be summarized as "All <Component> (<count>)". An unused key SHALL show "not used" and SHALL be deletable unless it is a `tia.*` key.

#### Scenario: More than two places
- **WHEN** a key is used in 12 places
- **THEN** 2 places are shown inline followed by "+10", and activating "+10" opens a scrollable panel listing all 12 grouped by screen

#### Scenario: Jump to a place
- **WHEN** the user activates "List › SearchBar" in the panel
- **THEN** the preview switches to the List screen and the SearchBar is highlighted

#### Scenario: Unused key
- **WHEN** a non-built-in key is not referenced anywhere in the config
- **THEN** its Used in cell shows "not used" and a delete action is available
