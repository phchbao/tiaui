import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { App } from 'antd';
import type { TiaConfig } from '@tiaui/config';
import type { ConfigUpdate } from './configEdits';

/** Holds a config in state for component tests and exposes the latest value. */
export function ConfigHarness({
  initial,
  latestRef,
  children,
}: {
  initial: TiaConfig;
  latestRef: { current: TiaConfig };
  children: (config: TiaConfig, update: ConfigUpdate) => ReactNode;
}) {
  const [config, setConfig] = useState(initial);
  useEffect(() => {
    latestRef.current = config;
  });
  const update: ConfigUpdate = (edit) => setConfig((c) => edit(c));
  return <App>{children(config, update)}</App>;
}
