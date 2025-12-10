import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { watchDist } from './vite-plugin-watch-dist.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), watchDist()],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    },
  },
  server: {
    port: 3000,
    open: true,
    watch: {
      // Watch the dist folder for changes when rollup rebuilds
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
});

