import type { UiText } from '../i18n';

/** Name of a token or prop in the interface language; unknown names are humanized (`headerBg` → "Header background"). */
export function controlLabel(name: string, t: UiText): string {
  const words = name
    .replace(/Bg(?=[A-Z]|$)/g, 'Background')
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .toLowerCase();
  return t(`control.${name}`, { defaultValue: words.charAt(0).toUpperCase() + words.slice(1) });
}
