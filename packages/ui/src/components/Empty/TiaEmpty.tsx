import { Empty } from 'antd';
import type { EmptyProps } from 'antd';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaEmptyProps extends TiaInstanceProps, Omit<EmptyProps, 'image'> {
  /** `default` illustration or the compact `simple` one used inside tables and selects. */
  look?: 'default' | 'simple';
}

/** Placeholder shown when there is nothing to display. Text defaults to `tia.empty.description`. */
export function TiaEmpty(input: TiaEmptyProps) {
  const text = useTiaText();
  const { tiaId, look = 'simple', description, ...rest } = useTiaOverrides('Empty', input);
  const image = look === 'simple' ? Empty.PRESENTED_IMAGE_SIMPLE : Empty.PRESENTED_IMAGE_DEFAULT;
  return (
    <Empty
      image={image}
      description={description ?? text('tia.empty.description')}
      {...tiaDataAttrs('Empty', tiaId)}
      {...rest}
    />
  );
}

export const tiaEmptyAllowlist: TiaAllowlist = {
  component: 'Empty',
  tokens: {},
  props: {
    look: { control: 'enum', options: ['default', 'simple'] },
    description: { control: 'key' },
  },
  builtinKeys: ['tia.empty.description'],
};
