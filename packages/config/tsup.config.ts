import { defineConfig } from 'tsup';
import { writeFile } from 'node:fs/promises';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2022',
  async onSuccess() {
    const { configJsonSchema } = await import('./src/schema');
    await writeFile(
      'dist/tiaui.config.schema.json',
      `${JSON.stringify(configJsonSchema, null, 2)}\n`,
    );
  },
});
