import { defineConfig } from 'vite';
import { resolve } from 'path';

/**
 * Vite configuration for VideoForge.
 * Supports two modes:
 * 1. Library mode: Build the core engine as a library
 * 2. Preview mode: Serve the web preview with HMR
 */
export default defineConfig(({ command }) => {
  const isPreview = command === 'serve';

  return {
    root: isPreview ? 'preview' : '.',
    build: {
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        name: 'VideoForge',
        formats: ['es', 'cjs'],
        fileName: (format) => `videoforge.${format === 'es' ? 'mjs' : 'cjs'}`,
      },
      rollupOptions: {
        external: ['commander'],
        output: {
          globals: {
            commander: 'Commander',
          },
        },
      },
      outDir: 'dist',
      sourcemap: true,
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    server: {
      port: 3000,
      open: true,
    },
    publicDir: 'preview',
  };
});
