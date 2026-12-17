import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const source = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  // Relative asset paths, so the build works from any static host sub-path.
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@tiaui/ui': source('../../packages/ui/src/index.ts'),
      '@tiaui/config': source('../../packages/config/src/index.ts'),
    },
  },
});
