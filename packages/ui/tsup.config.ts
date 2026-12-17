import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2022',
  splitting: true,
  // Every entry and chunk is a client module, so Next.js server components can import the kit.
  banner: { js: '"use client";' },
  // Peers (react, antd, dayjs, icons) and their subpaths are external automatically.
  external: [/^antd\//, /^dayjs\//, /^@ant-design\/icons/],
});
