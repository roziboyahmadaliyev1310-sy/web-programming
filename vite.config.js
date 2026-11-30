import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  publicDir: false,
  plugins: [react(), {
    name: 'personal-page-react-dev-entry',
    apply: 'serve',
    transformIndexHtml(html) {
      return html.replace(
        '<script type="module" src="assets/personal-page.js"></script>',
        '<script type="module" src="/src/main.jsx"></script>',
      );
    },
  }],
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    lib: {
      entry: 'src/main.jsx',
      formats: ['es'],
      fileName: 'personal-page',
    },
    rollupOptions: {
      output: {
        entryFileNames: 'personal-page.js',
        assetFileNames: '[name][extname]',
      },
    },
  },
});
