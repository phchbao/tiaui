## Purpose

Lets people change how screens look through data in a versioned config file, applied in three layers (global, screen, component instance) and restricted to an allowlist, so that customizations survive upgrades of the kit.

## ADDED Requirements

### Requirement: Three customization layers
The config SHALL support three layers applied in order: global tokens, per-screen overrides, and per-component-instance overrides. A narrower layer SHALL win over a wider one, and a value not set in a layer SHALL fall back to the next wider layer, then to the kit default.

#### Scenario: Screen override wins over global
- **WHEN** the global primary color is blue and the List screen sets the primary color to green
- **THEN** primary-colored elements on the List screen are green and on other screens are blue

#### Scenario: Instance override wins over screen
- **WHEN** the List screen sets Button size to "middle" and one button instance sets size to "small"
- **THEN** that one button is small and the other buttons on the List screen are middle

### Requirement: Allowlisted keys only
Each component SHALL publish the list of tokens and props that can be customized. The config runtime MUST ignore any key that is not on the allowlist and SHALL report it as a validation warning. Free-form CSS MUST NOT be accepted.

#### Scenario: Unknown key is ignored
- **WHEN** a config sets a prop that is not on `TiaButton`'s allowlist
- **THEN** the button renders as if the key were absent and validation reports a warning naming the key

### Requirement: Sparse storage
The config SHALL store only values that differ from the kit defaults. Resetting a value to its default SHALL remove it from the config.

#### Scenario: Reset removes the entry
- **WHEN** a user changes a token and then resets it to the default
- **THEN** the saved config contains no entry for that token

### Requirement: Versioned schema with migration
Every config SHALL carry a `schemaVersion`. Loading a config with an older supported version SHALL migrate it to the current version without losing values. Loading a config with a newer or invalid version SHALL fail with a readable error and leave the current state unchanged.

#### Scenario: Old config is migrated
- **WHEN** a config exported with an older supported `schemaVersion` is loaded
- **THEN** it is upgraded to the current version and renders the same customizations

#### Scenario: Invalid config is rejected
- **WHEN** a config fails schema validation
- **THEN** loading stops, an error message lists the failing fields, and the previous state stays active

### Requirement: Neutral default theme
With an empty config, the kit SHALL render a neutral default theme that uses no company brand colors, fonts or icons.

#### Scenario: Empty config
- **WHEN** the kit renders with an empty config
- **THEN** it uses the default neutral palette and the system font stack
