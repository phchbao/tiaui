import type { ReactNode } from 'react';
import { useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';
import { TiaModal } from '../Modal/TiaModal';

export interface TiaConfirmModalProps extends TiaInstanceProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void | Promise<void>;
  /** Defaults to `tia.confirm.title`. */
  title?: ReactNode;
  children?: ReactNode;
  /** `danger` turns the confirm button red, for deletes. */
  tone?: 'default' | 'danger';
  confirmLabel?: ReactNode;
  cancelLabel?: ReactNode;
  loading?: boolean;
}

/** OK handler that runs `onConfirm`, then closes once it resolves. */
function confirmThenClose({ onConfirm, onOpenChange }: TiaConfirmModalProps) {
  return async () => {
    await onConfirm();
    onOpenChange(false);
  };
}

/** Yes/no question before an action. Closes after `onConfirm` resolves. */
export function TiaConfirmModal(input: TiaConfirmModalProps) {
  const text = useTiaText();
  const props = useTiaOverrides('ConfirmModal', input);
  const { tiaId, open, onOpenChange, title, children, tone = 'default' } = props;
  return (
    <TiaModal
      tiaId={tiaId}
      open={open}
      onOpenChange={onOpenChange}
      title={title ?? text('tia.confirm.title')}
      okLabel={props.confirmLabel}
      cancelLabel={props.cancelLabel}
      okButtonProps={{ danger: tone === 'danger' }}
      confirmLoading={props.loading}
      width={420}
      onOk={confirmThenClose(props)}
    >
      {children}
    </TiaModal>
  );
}

export const tiaConfirmModalAllowlist: TiaAllowlist = {
  component: 'ConfirmModal',
  themeKey: 'Modal',
  tokens: {},
  props: { tone: { control: 'enum', options: ['default', 'danger'] }, title: { control: 'key' } },
  builtinKeys: ['tia.confirm.title', 'tia.modal.ok', 'tia.modal.cancel'],
};
