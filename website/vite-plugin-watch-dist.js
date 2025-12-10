// Vite plugin to watch dist folder changes and reload the page
import { watch } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function watchDist() {
  return {
    name: 'watch-dist',
    configureServer(server) {
      const distPath = resolve(__dirname, '../dist');
      const filesToWatch = ['index.cjs.js', 'index.esm.js'];
      
      filesToWatch.forEach(file => {
        const filePath = resolve(distPath, file);
        try {
          watch(filePath, { persistent: true }, (eventType) => {
            if (eventType === 'change') {
              // Trigger a full page reload when dist files change
              server.ws.send({
                type: 'full-reload',
              });
            }
          });
        } catch (err) {
          // File might not exist yet, that's okay
          console.warn(`Could not watch ${filePath}:`, err.message);
        }
      });
    },
  };
}

