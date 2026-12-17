import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app's source lives in src/; the root index.html is the double-click preview and is left alone.
export default defineConfig({
  root: 'src',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
});
