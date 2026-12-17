import type { TiaAllowlist } from './allowlist';
import { tiaGlobalAllowlist } from './allowlist';
import { tiaAppShellAllowlist } from './components/AppShell/TiaAppShell';
import { tiaButtonAllowlist } from './components/Button/TiaButton';
import { tiaCardAllowlist } from './components/Card/TiaCard';
import { tiaCheckboxAllowlist } from './components/Checkbox/TiaCheckbox';
import { tiaConfirmModalAllowlist } from './components/ConfirmModal/TiaConfirmModal';
import { tiaDatePickerAllowlist } from './components/DatePicker/TiaDatePicker';
import { tiaDrawerAllowlist } from './components/Drawer/TiaDrawer';
import { tiaEmptyAllowlist } from './components/Empty/TiaEmpty';
import { tiaInputAllowlist } from './components/Input/TiaInput';
import { tiaModalAllowlist } from './components/Modal/TiaModal';
import { tiaNumberAllowlist } from './components/Number/TiaNumber';
import { tiaProgressAllowlist } from './components/Progress/TiaProgress';
import { tiaRadioAllowlist } from './components/Radio/TiaRadio';
import { tiaRangePickerAllowlist } from './components/RangePicker/TiaRangePicker';
import { tiaSearchBarAllowlist } from './components/SearchBar/TiaSearchBar';
import { tiaSelectAllowlist } from './components/Select/TiaSelect';
import { tiaSpinAllowlist } from './components/Spin/TiaSpin';
import { tiaSwitchAllowlist } from './components/Switch/TiaSwitch';
import { tiaTableAllowlist } from './components/Table/TiaTable';
import { tiaTabsAllowlist } from './components/Tabs/TiaTabs';
import { tiaTagAllowlist } from './components/Tag/TiaTag';
import { tiaToastAllowlist } from './components/Toast/useTiaToast';
import { tiaTreeAllowlist } from './components/Tree/TiaTree';

export * from './allowlist';
export * from './types';
export * from './hooks/useControllable';
export * from './i18n/builtinMessages';
export * from './locale/loadLocale';
export * from './provider/context';
export * from './provider/hooks';
export * from './provider/TiaProvider';
export * from './theme/cssVars';
export * from './components/AppShell/TiaAppShell';
export * from './components/Button/TiaButton';
export * from './components/Card/TiaCard';
export * from './components/Checkbox/TiaCheckbox';
export * from './components/ConfirmModal/TiaConfirmModal';
export * from './components/DatePicker/TiaDatePicker';
export * from './components/Drawer/TiaDrawer';
export * from './components/Empty/TiaEmpty';
export * from './components/Input/TiaInput';
export * from './components/Modal/TiaModal';
export * from './components/Number/TiaNumber';
export * from './components/Progress/TiaProgress';
export * from './components/Radio/TiaRadio';
export * from './components/RangePicker/TiaRangePicker';
export * from './components/SearchBar/TiaSearchBar';
export * from './components/Select/TiaSelect';
export * from './components/Spin/TiaSpin';
export * from './components/Switch/TiaSwitch';
export * from './components/Table/TiaTable';
export * from './components/Tabs/TiaTabs';
export * from './components/Tag/TiaTag';
export * from './components/Toast/useTiaToast';
export * from './components/Tree/TiaTree';

/** Every allowlist keyed by component name (`global` holds the global tokens), for `@tiaui/config`. */
export const tiaAllowlists: Record<string, TiaAllowlist> = Object.fromEntries(
  [
    tiaGlobalAllowlist,
    tiaAppShellAllowlist,
    tiaCardAllowlist,
    tiaButtonAllowlist,
    tiaInputAllowlist,
    tiaNumberAllowlist,
    tiaSelectAllowlist,
    tiaDatePickerAllowlist,
    tiaRangePickerAllowlist,
    tiaCheckboxAllowlist,
    tiaRadioAllowlist,
    tiaSwitchAllowlist,
    tiaTableAllowlist,
    tiaSearchBarAllowlist,
    tiaTabsAllowlist,
    tiaTreeAllowlist,
    tiaTagAllowlist,
    tiaProgressAllowlist,
    tiaModalAllowlist,
    tiaConfirmModalAllowlist,
    tiaDrawerAllowlist,
    tiaToastAllowlist,
    tiaEmptyAllowlist,
    tiaSpinAllowlist,
  ].map((allowlist) => [allowlist.component, allowlist]),
);
