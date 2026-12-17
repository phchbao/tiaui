import type { ScreenManifest } from '@tiaui/config';
import { appInstances } from './SampleApp';
import { sampleScreens } from './screens';

export { SampleApp, appInstances } from './SampleApp';
export type { SampleAppProps } from './SampleApp';
export { sampleScreens } from './screens';
export { screenMessages } from './messages';
export { LanguageSwitch } from './LanguageSwitch';
export type { LanguageSwitchProps } from './LanguageSwitch';
export type { SampleScreen } from './types';

/** Every customizable instance, per screen, for `buildUsedIn` and the customization panel. */
export const screenManifests: ScreenManifest[] = [
  { id: 'app', instances: appInstances },
  ...sampleScreens.map(({ id, instances }) => ({ id, instances })),
];
export {
  catalogFromLocaleFiles,
  createI18n,
  localeFilesFromCatalog,
  resourcesFromCatalog,
  translateFromI18n,
} from './i18n';
export { CONFIG_SCRIPT_ID, configJsonFromHtml, embedConfigInHtml } from './embed';
export {
  ConfiguredApp,
  ConfiguredProviders,
  screenThemeFromConfig,
  baseMessages,
  catalogFromConfig,
  overrideResolverFromConfig,
} from './ConfiguredApp';
export type { ConfiguredAppProps, ConfiguredProvidersProps } from './ConfiguredApp';
