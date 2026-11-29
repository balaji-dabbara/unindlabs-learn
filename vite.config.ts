import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Mermaid and its optional layout engines are split into lazy chunks that load only on lessons
    // with a diagram, so their size does not affect the first page load.
    chunkSizeWarningLimit: 1600,
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
