import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const source = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// One self-contained index.html (JS and CSS inlined) that opens from file:// by double-click.
// It is written into the playground's public folder, which serves and caches it for export.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: {
      '@tiaui/ui': source('../../packages/ui/src/index.ts'),
      '@tiaui/config': source('../../packages/config/src/index.ts'),
    },
  },
  build: {
    outDir: source('../playground/public/viewer'),
    emptyOutDir: true,
  },
});
