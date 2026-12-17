import { Tree } from 'antd';
import type { TreeProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaTreeProps
  extends
    TiaInstanceProps,
    Omit<TreeProps, 'selectedKeys' | 'defaultSelectedKeys' | 'onSelect' | 'multiple'> {
  selectedKey?: string | null;
  defaultSelectedKey?: string | null;
  onSelectedKeyChange?: (key: string | null) => void;
}

/** Hierarchical list with single selection. */
export function TiaTree(input: TiaTreeProps) {
  const {
    tiaId,
    selectedKey,
    defaultSelectedKey = null,
    onSelectedKeyChange,
    ...rest
  } = useTiaOverrides('Tree', input);
  const [current, setCurrent] = useControllable(
    selectedKey,
    defaultSelectedKey,
    onSelectedKeyChange,
  );
  return (
    <Tree
      selectedKeys={current === null ? [] : [current]}
      onSelect={(keys) => setCurrent(keys[0] === undefined ? null : String(keys[0]))}
      {...tiaDataAttrs('Tree', tiaId)}
      {...rest}
    />
  );
}

export const tiaTreeAllowlist: TiaAllowlist = {
  component: 'Tree',
  tokens: { nodeSelectedBg: { control: 'color' } },
  props: { showLine: { control: 'boolean' }, defaultExpandAll: { control: 'boolean' } },
};
