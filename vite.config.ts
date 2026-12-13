import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use './' base so the built site works cleanly on GitHub Pages subpaths,
// Vercel, Netlify, or custom domains without broken asset paths.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-pdf': ['pdf-lib'],
        },
      },
    },
  },
});
