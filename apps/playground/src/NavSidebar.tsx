import { SearchOutlined } from '@ant-design/icons';
import { Input, Menu, Typography } from 'antd';
import { sampleScreens } from '@tiaui/screens';
import { componentDocs, GROUPS } from './docs/catalog';
import { useUiText } from './i18n';
import type { UiText } from './i18n';
import type { Page } from './panel/CustomizePanel';
import type { PlaygroundProps } from './usePlayground';

const menuKeyOf = (page: Page) =>
  page.kind === 'component'
    ? `c:${page.key}`
    : page.kind === 'screen'
      ? `s:${page.id}`
      : 'overview';

function pageOf(key: string): Page {
  if (key.startsWith('c:')) return { kind: 'component', key: key.slice(2) };
  if (key.startsWith('s:')) return { kind: 'screen', id: key.slice(2) };
  return { kind: 'overview' };
}

/** Component groups plus the example screens, unfiltered. */
function allNavGroups(t: UiText) {
  const componentGroups = GROUPS.map((group) => ({
    key: group,
    label: t(`group.${group}`),
    children: componentDocs
      .filter((d) => d.group === group)
      .map((d) => ({ key: `c:${d.key}`, label: d.name })),
  }));
  const examples = sampleScreens.map((s) => ({
    key: `s:${s.id}`,
    label: t(`screen.name.${s.id}`),
  }));
  return [...componentGroups, { key: 'examples', label: t('nav.examples'), children: examples }];
}

/** Sidebar items whose name contains the query; groups left empty are hidden. */
function navItemsFor(query: string, t: UiText) {
  const q = query.trim().toLowerCase();
  const groups = allNavGroups(t)
    .map((g) => ({
      ...g,
      type: 'group' as const,
      children: g.children.filter((item) => item.label.toLowerCase().includes(q)),
    }))
    .filter((g) => g.children.length > 0);
  return q ? groups : [{ key: 'overview', label: t('nav.startHere') }, ...groups];
}

function NavSearch({ pg }: PlaygroundProps) {
  const t = useUiText();
  return (
    <div className="pg-nav__search">
      <Input
        allowClear
        prefix={<SearchOutlined />}
        placeholder={t('nav.search')}
        aria-label={t('nav.search')}
        value={pg.navQuery}
        onChange={(e) => pg.setNavQuery(e.target.value)}
      />
    </div>
  );
}

/** Searchable list of components and example screens. */
export function NavSidebar({ pg }: PlaygroundProps) {
  const t = useUiText();
  const items = navItemsFor(pg.navQuery, t);
  return (
    <nav className="pg-nav" aria-label={t('nav.aria')}>
      <NavSearch pg={pg} />
      {items.length > 0 ? (
        <Menu
          mode="inline"
          selectedKeys={[menuKeyOf(pg.page)]}
          items={items}
          onClick={({ key }) => pg.open(pageOf(key))}
        />
      ) : (
        <Typography.Text type="secondary" className="pg-nav__empty">
          {t('nav.noMatch', { query: pg.navQuery })}
        </Typography.Text>
      )}
    </nav>
  );
}
