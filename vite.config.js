import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Asset discovery now runs via Vite-native `import.meta.glob` in
 * `src/utils/assetScanner.js`, reading exclusively from `src/assets/`.
 */
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  server: { allowedHosts: ['terminal.local'] },
  build: {
    chunkSizeWarningLimit: 950,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three') ||
            id.includes('node_modules/three-stdlib')
          ) {
            return 'webgl-three';
          }
          if (id.includes('node_modules/@paper-design')) {
            return 'paper-shaders';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'framer-motion';
          }
        },
      },
    },
  },
});
