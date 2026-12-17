import { useState } from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import { sizeControl } from '../../allowlist';
import type { TiaAllowlist } from '../../allowlist';
import type { TiaSize } from '../../types';

export interface TiaTabsProps
  extends
    TiaInstanceProps,
    Omit<TabsProps, 'activeKey' | 'defaultActiveKey' | 'onChange' | 'size' | 'type'> {
  activeKey?: string;
  defaultActiveKey?: string;
  onActiveKeyChange?: (key: string) => void;
  size?: TiaSize;
  look?: 'line' | 'card';
}

/** Switch between views. Arrow keys move between tabs. */
export function TiaTabs(input: TiaTabsProps) {
  const props = useTiaOverrides('Tabs', input);
  const { tiaId, activeKey, defaultActiveKey, onActiveKeyChange, items, ...tabsProps } = props;
  const { size = 'middle', look = 'line', ...rest } = tabsProps;
  const [initial] = useState(defaultActiveKey ?? items?.[0]?.key ?? '');
  const [current, setCurrent] = useControllable(activeKey, initial, onActiveKeyChange);
  return (
    <Tabs
      activeKey={current}
      onChange={setCurrent}
      size={size}
      type={look}
      items={items}
      {...tiaDataAttrs('Tabs', tiaId)}
      {...rest}
    />
  );
}

export const tiaTabsAllowlist: TiaAllowlist = {
  component: 'Tabs',
  tokens: { inkBarColor: { control: 'color' }, itemSelectedColor: { control: 'color' } },
  props: { size: sizeControl, look: { control: 'enum', options: ['line', 'card'] } },
};
