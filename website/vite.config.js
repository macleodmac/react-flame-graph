import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { watchDist } from './vite-plugin-watch-dist.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === 'serve';

  return {
    plugins: [react(), watchDist()],
    resolve: {
      alias: {
        'react-native': 'react-native-web',
        // In dev mode, use source files directly instead of built dist
        // In production build, use the built package from dist
        ...(isDev && {
          'react-flame-graph': path.resolve(__dirname, '../src/index.ts'),
        }),
      },
    },
    server: {
      port: 3000,
      open: true,
      watch: {
        // Watch the dist folder for changes when vite rebuilds
        ignored: ['!**/../dist/**'],
      },
      fs: {
        // Allow serving files from the parent directory
        allow: ['..'],
      },
    },
    build: {
      outDir: 'build',
      sourcemap: false,
    },
    publicDir: 'public',
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    define: {
      global: 'globalThis',
    },
  };
});
