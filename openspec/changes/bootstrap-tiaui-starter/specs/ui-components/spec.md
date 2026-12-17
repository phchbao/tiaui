## Purpose

Defines the Tia component set that applications and the playground build screens from, and the API conventions every component follows so that the kit stays consistent, small and easy to learn.

## ADDED Requirements

### Requirement: Component set
The kit SHALL provide exactly one component per job, prefixed `Tia`, covering: AppShell (sidebar, header, breadcrumb), Card, Button, Input, Number, Select, DatePicker, RangePicker, Checkbox, Radio, Switch, Table (pagination can be turned off), SearchBar, Tabs, Tree, Tag, Progress, Modal, ConfirmModal, Drawer, Toast, Empty and Spin. The kit MUST NOT ship two components that do the same job.

#### Scenario: Every listed component is exported
- **WHEN** a consumer imports each listed `Tia*` name from `@tiaui/ui`
- **THEN** every import resolves to a renderable component

#### Scenario: Table without pagination
- **WHEN** `TiaTable` is rendered with pagination turned off
- **THEN** all rows render and no pagination control is shown

### Requirement: Controlled and uncontrolled values
Every value-holding component SHALL accept `value` (controlled), `defaultValue` (uncontrolled) and an `on<Value>Change` callback. Event props SHALL put the noun before the verb (for example `onPageChange`, `onOpenChange`).

#### Scenario: Uncontrolled input keeps its own state
- **WHEN** `TiaInput` is rendered with `defaultValue="a"` and the user types "b"
- **THEN** the input shows "ab" and `onValueChange` is called with "ab"

#### Scenario: Controlled input follows its prop
- **WHEN** `TiaInput` is rendered with `value="a"` and the parent does not update `value` after the user types
- **THEN** the input keeps showing "a"

### Requirement: Style pass-through
Every component SHALL accept `className` and `style` and apply them to its root element. It SHALL accept semantic `classNames` and `styles` for each named part it documents, and SHALL forward unknown DOM props to its root element.

#### Scenario: className reaches the root
- **WHEN** `TiaButton` is rendered with `className="x"`
- **THEN** the rendered root element has class `x`

#### Scenario: Semantic part styling
- **WHEN** `TiaCard` is rendered with `classNames={{ header: "h" }}`
- **THEN** the card header element has class `h`

### Requirement: Variants as enums
Visual variants and sizes SHALL be expressed as enum props (`variant`, `size`), not as several boolean flags.

#### Scenario: Variant prop
- **WHEN** `TiaButton` is rendered with `variant="danger"`
- **THEN** it renders the danger appearance, and no `danger` boolean prop is needed

### Requirement: No hard-coded text
Components MUST NOT render hard-coded human-readable text. Every built-in text SHALL come from a `tia.*` catalog key resolved through the active translate function.

#### Scenario: Built-in text follows language
- **WHEN** `TiaEmpty` is rendered with the active language set to `vi`
- **THEN** it shows the Vietnamese value of its `tia.*` key

### Requirement: Accessible by default
Interactive components SHALL be operable by keyboard, SHALL show a visible focus indicator, and SHALL expose an accessible name.

#### Scenario: Keyboard activation
- **WHEN** focus is on `TiaButton` and the user presses Enter or Space
- **THEN** its click handler runs

#### Scenario: Icon-only button has a name
- **WHEN** `TiaButton` is rendered with only an icon and an `aria-label`
- **THEN** assistive technology reports that label as the button name
