import type { ComponentType, ReactNode } from 'react';
import type { InstanceManifest } from '@tiaui/config';

/** A sample screen: its component plus the instances it renders (for customization and Used in). */
export interface SampleScreen {
  id: string;
  titleKey: string;
  icon: ReactNode;
  Component: ComponentType;
  instances: readonly InstanceManifest[];
}
