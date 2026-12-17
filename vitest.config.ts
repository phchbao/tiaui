import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const src = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@tiaui/ui': src('./packages/ui/src/index.ts'),
      '@tiaui/config': src('./packages/config/src/index.ts'),
      '@tiaui/screens': src('./apps/screens/src/index.ts'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: [
      'packages/*/src/**/*.test.{ts,tsx}',
      'apps/*/src/**/*.test.{ts,tsx}',
      'templates/*/src/**/*.test.{ts,tsx}',
      'scripts/**/*.test.ts',
    ],
    css: true,
    // Full-app UI tests (antd + userEvent) can exceed the 5 s default when every file runs in parallel.
    testTimeout: 20_000,
  },
});
