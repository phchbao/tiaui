import { Drawer } from 'antd';
import type { DrawerProps } from 'antd';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaDrawerProps
  extends TiaInstanceProps, Omit<DrawerProps, 'open' | 'onClose' | 'size'> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Width (or height for top/bottom) in px. */
  size?: number;
}

/** Side panel for details or secondary forms. Escape and the close button close it. */
export function TiaDrawer(input: TiaDrawerProps) {
  const text = useTiaText();
  const {
    tiaId,
    open,
    defaultOpen = false,
    onOpenChange,
    size = 480,
    ...rest
  } = useTiaOverrides('Drawer', input);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <Drawer
      open={isOpen}
      onClose={() => setOpen(false)}
      size={size}
      closable={{ 'aria-label': text('tia.modal.close') }}
      {...tiaDataAttrs('Drawer', tiaId)}
      {...rest}
    />
  );
}

export const tiaDrawerAllowlist: TiaAllowlist = {
  component: 'Drawer',
  tokens: { colorBgElevated: { control: 'color' } },
  props: {
    size: { control: 'number', min: 280, max: 1200, step: 10 },
    placement: { control: 'enum', options: ['right', 'left', 'top', 'bottom'] },
  },
  builtinKeys: ['tia.modal.close'],
};
