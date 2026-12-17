import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { resolveCatalog } from '@tiaui/config';
import { TiaProvider, tiaAllowlists } from '@tiaui/ui';
import {
  createI18n,
  sampleScreens,
  SampleApp,
  screenManifests,
  screenMessages,
  translateFromI18n,
} from './index';
import { orders } from './data';

const instances = screenManifests.flatMap((s) => s.instances);
/** Instances with no DOM until opened (overlays) or ever (the toast hook). */
const HIDDEN = new Set(['Modal', 'ConfirmModal', 'Drawer', 'Toast']);
/** Rendered only in some states (empty results). */
const CONDITIONAL = new Set(['list.empty']);

describe('sample screens', () => {
  it('use every Tia component', () => {
    const used = new Set(instances.map((i) => i.component));
    const all = Object.keys(tiaAllowlists).filter((name) => name !== 'global');
    expect(all.filter((name) => !used.has(name))).toEqual([]);
  });

  it('give every instance a unique id and use only catalog keys with en and vi', () => {
    const ids = instances.map((i) => i.tiaId);
    expect(new Set(ids).size).toBe(ids.length);
    const keys = instances.flatMap((i) => Object.values(i.textKeys ?? {}));
    expect(keys.filter((key) => !screenMessages[key])).toEqual([]);
    const incomplete = Object.entries(screenMessages).filter(([, v]) => !v.en || !v.vi);
    expect(incomplete).toEqual([]);
  });

  it.each(sampleScreens.map((s) => s.id))('%s renders every visible instance', (screenId) => {
    const i18n = createI18n(resolveCatalog(screenMessages, { schemaVersion: 1 }), 'en');
    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <TiaProvider t={translateFromI18n(i18n)}>
          <SampleApp screenId={screenId} />
        </TiaProvider>
      </I18nextProvider>,
    );
    const manifest = screenManifests.filter((s) => s.id === screenId || s.id === 'app');
    const missing = manifest
      .flatMap((s) => s.instances)
      .filter((i) => !HIDDEN.has(i.component) && !CONDITIONAL.has(i.tiaId))
      .filter((i) => !container.querySelector(`[data-tia-id="${i.tiaId}"]`))
      .map((i) => i.tiaId);
    expect(missing).toEqual([]);
  });

  it('sorts the order list by amount from the column header', async () => {
    const i18n = createI18n(resolveCatalog(screenMessages, { schemaVersion: 1 }), 'en');
    render(
      <I18nextProvider i18n={i18n}>
        <TiaProvider t={translateFromI18n(i18n)}>
          <SampleApp screenId="list" />
        </TiaProvider>
      </I18nextProvider>,
    );
    const amount = screen.getByRole('columnheader', { name: /Amount/ });
    await userEvent.click(amount);
    await userEvent.click(amount);
    const largest = [...orders].sort((a, b) => b.amount - a.amount)[0];
    const firstRow = screen.getAllByRole('row')[1];
    if (!firstRow || !largest) throw new Error('no rows');
    expect(within(firstRow).getByText(largest.no)).toBeInTheDocument();
  });
});
