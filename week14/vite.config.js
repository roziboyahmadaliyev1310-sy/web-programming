import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative, so the built dist/ folder also works on GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
});
