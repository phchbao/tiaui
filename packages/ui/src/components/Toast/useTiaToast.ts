import { App } from 'antd';
import type { ReactNode } from 'react';
import type { TiaAllowlist } from '../../allowlist';

export interface TiaToast {
  success: (content: ReactNode) => void;
  info: (content: ReactNode) => void;
  warning: (content: ReactNode) => void;
  error: (content: ReactNode) => void;
}

/** Short, non-blocking feedback. Use inside `TiaProvider`; pass translated text. */
export function useTiaToast(): TiaToast {
  const { message } = App.useApp();
  return {
    success: (content) => void message.success(content),
    info: (content) => void message.info(content),
    warning: (content) => void message.warning(content),
    error: (content) => void message.error(content),
  };
}

export const tiaToastAllowlist: TiaAllowlist = {
  component: 'Toast',
  themeKey: 'Message',
  tokens: { contentBg: { control: 'color' } },
  props: {},
};
