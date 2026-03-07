import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../renderer',
    emptyOutDir: true,
  },
  base: './',
  server: {
    port: 5173,
  },
});
