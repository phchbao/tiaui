import { screenManifests } from '@tiaui/screens';

export type ComponentGroup = 'layout' | 'actions' | 'entry' | 'display' | 'feedback';

/** A kit component; its group label and summary are interface texts (`group.*`, `summary.<key>`). */
export interface ComponentDoc {
  /** Allowlist / config name, e.g. `Table`. */
  key: string;
  /** Name in code, e.g. `TiaTable`. */
  name: string;
  group: ComponentGroup;
}

const doc = (key: string, group: ComponentGroup, name = `Tia${key}`): ComponentDoc => ({
  key,
  name,
  group,
});

/** Every kit component, in sidebar order. */
export const componentDocs: ComponentDoc[] = [
  doc('AppShell', 'layout'),
  doc('Card', 'layout'),
  doc('Button', 'actions'),
  doc('Input', 'entry'),
  doc('Number', 'entry'),
  doc('Select', 'entry'),
  doc('DatePicker', 'entry'),
  doc('RangePicker', 'entry'),
  doc('Checkbox', 'entry'),
  doc('Radio', 'entry'),
  doc('Switch', 'entry'),
  doc('SearchBar', 'entry'),
  doc('Table', 'display'),
  doc('Tabs', 'display'),
  doc('Tree', 'display'),
  doc('Tag', 'display'),
  doc('Progress', 'display'),
  doc('Empty', 'display'),
  doc('Modal', 'feedback'),
  doc('ConfirmModal', 'feedback'),
  doc('Drawer', 'feedback'),
  doc('Toast', 'feedback', 'useTiaToast'),
  doc('Spin', 'feedback'),
];

export const GROUPS: ComponentGroup[] = ['layout', 'actions', 'entry', 'display', 'feedback'];

export const docOf = (key: string): ComponentDoc | undefined =>
  componentDocs.find((d) => d.key === key);

/** Components used on a screen, in first-use order. */
export const componentsOnScreen = (screenId: string): string[] => [
  ...new Set(
    screenManifests.find((s) => s.id === screenId)?.instances.map((i) => i.component) ?? [],
  ),
];

/** Example screens that use a component. */
export const screensUsing = (key: string): string[] =>
  screenManifests
    .filter((s) => s.id !== 'app' && s.instances.some((i) => i.component === key))
    .map((s) => s.id);
