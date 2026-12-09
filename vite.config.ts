import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            return 'vendor-misc';
          }
          if (id.includes('/src/data/curriculum/')) {
            const file = id.split('/src/data/curriculum/')[1]?.replace('.ts', '');
            return file ? `curriculum-${file}` : 'data-curriculum';
          }
          if (id.includes('/src/data/questionBank/')) {
            return 'data-questionbank';
          }
          if (id.includes('/src/data/')) {
            return 'data-core';
          }
        },
      },
    },
  },
});
