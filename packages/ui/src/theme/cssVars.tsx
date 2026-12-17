import type { CSSProperties, ReactNode } from 'react';
import { theme } from 'antd';
import type { GlobalToken } from 'antd';
import './tia-root.css';

/** `--tia-*` variables derived from the active Ant Design tokens, for the kit's own CSS. */
export function cssVarsFromToken(token: GlobalToken): CSSProperties {
  return {
    '--tia-color-primary': token.colorPrimary,
    '--tia-color-text': token.colorText,
    '--tia-color-text-secondary': token.colorTextSecondary,
    '--tia-color-border': token.colorBorderSecondary,
    '--tia-color-bg-container': token.colorBgContainer,
    '--tia-color-bg-layout': token.colorBgLayout,
    '--tia-border-radius': `${token.borderRadius}px`,
    '--tia-font-size': `${token.fontSize}px`,
    '--tia-padding': `${token.padding}px`,
    '--tia-padding-sm': `${token.paddingSM}px`,
    '--tia-margin': `${token.margin}px`,
  } as CSSProperties;
}

/** Publishes `--tia-*` variables for its subtree without adding a layout box. */
export function TiaCssVars({ children }: { children: ReactNode }) {
  const { token } = theme.useToken();
  return (
    <div className="tia-root" style={cssVarsFromToken(token)}>
      {children}
    </div>
  );
}
