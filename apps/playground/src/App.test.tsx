import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App as AntApp } from 'antd';
import { App } from './App';
import { uiI18n } from './i18n';

afterEach(async () => {
  localStorage.clear();
  await uiI18n.changeLanguage('en');
});

const renderApp = () =>
  render(
    <AntApp>
      <App />
    </AntApp>,
  );

const nav = () => screen.getByRole('navigation', { name: 'Components and screens' });

describe('playground App', () => {
  it('lists components by their code names and opens a component page', async () => {
    renderApp();
    await userEvent.click(within(nav()).getByText('TiaTable'));
    expect(screen.getByRole('heading', { name: 'TiaTable' })).toBeInTheDocument();
    expect(screen.getByText(/import \{ TiaTable \} from '@tiaui\/ui'/)).toBeInTheDocument();
    expect(document.querySelector('[data-tia-id="demo.table"]')).not.toBeNull();
  });

  it('filters the sidebar by the search text', async () => {
    renderApp();
    await userEvent.type(within(nav()).getByRole('textbox', { name: 'Search components' }), 'date');
    expect(within(nav()).getByText('TiaDatePicker')).toBeInTheDocument();
    expect(within(nav()).queryByText('TiaTable')).toBeNull();
    expect(within(nav()).queryByText('Start here')).toBeNull();
  });

  it('switches the interface language from the top bar', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('combobox', { name: 'Language' }));
    await userEvent.click(await screen.findByText('vi · Tiếng Việt'));
    const viNav = screen.getByRole('navigation', { name: 'Component và màn hình' });
    expect(within(viNav).getByText('Bắt đầu')).toBeInTheDocument();
  });

  it('selects a component picked in an example screen', async () => {
    renderApp();
    await userEvent.click(within(nav()).getByText('Dashboard'));
    await userEvent.click(screen.getByRole('button', { name: /Pick a component/ }));
    const card = document.querySelector('[data-tia-id="dashboard.orders"]');
    if (!card) throw new Error('dashboard card not rendered');
    await userEvent.click(card);
    const panel = screen.getByRole('complementary', { name: 'Customization' });
    expect(within(panel).getByText('dashboard.orders')).toBeInTheDocument();
    expect(within(panel).getByRole('tab', { name: 'Picked', selected: true })).toBeInTheDocument();
  });

  it('jumps from Used in to the screen and highlights the instance', async () => {
    renderApp();
    await userEvent.click(screen.getByText('Languages'));
    await userEvent.type(
      screen.getByRole('searchbox', { name: 'Search keys' }),
      'auth.field.remember',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Login › TiaCheckbox' }));
    expect(document.querySelector('[data-tia-id="login.remember"]')).not.toBeNull();
    const styles = [...document.querySelectorAll('style')].map((s) => s.textContent).join('\n');
    expect(styles).toContain('[data-tia-id="login.remember"]');
  });
});
