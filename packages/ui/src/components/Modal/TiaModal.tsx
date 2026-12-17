import { Modal } from 'antd';
import type { ModalProps } from 'antd';
import type { ReactNode } from 'react';
import { useControllable } from '../../hooks/useControllable';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaModalProps
  extends
    TiaInstanceProps,
    Omit<ModalProps, 'open' | 'onCancel' | 'okText' | 'cancelText' | 'wrapProps'> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Defaults to `tia.modal.ok`. */
  okLabel?: ReactNode;
  /** Defaults to `tia.modal.cancel`. */
  cancelLabel?: ReactNode;
}

/** Dialog. Escape, the close button and Cancel all call `onOpenChange(false)`. */
export function TiaModal(input: TiaModalProps) {
  const text = useTiaText();
  const props = useTiaOverrides('Modal', input);
  const { tiaId, open, defaultOpen = false, onOpenChange, okLabel, cancelLabel, ...rest } = props;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <Modal
      open={isOpen}
      onCancel={() => setOpen(false)}
      okText={okLabel ?? text('tia.modal.ok')}
      cancelText={cancelLabel ?? text('tia.modal.cancel')}
      closable={{ 'aria-label': text('tia.modal.close') }}
      wrapProps={tiaDataAttrs('Modal', tiaId)}
      {...rest}
    />
  );
}

export const tiaModalAllowlist: TiaAllowlist = {
  component: 'Modal',
  tokens: {
    titleFontSize: { control: 'number', min: 14, max: 24 },
    contentBg: { control: 'color' },
  },
  props: {
    width: { control: 'number', min: 320, max: 1200, step: 10 },
    centered: { control: 'boolean' },
  },
  builtinKeys: ['tia.modal.ok', 'tia.modal.cancel', 'tia.modal.close'],
};
