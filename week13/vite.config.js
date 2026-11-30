import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'restore-shared-theme-stylesheet',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          if (html.includes('../theme-toggle.css')) return html
          return html.replace('</head>', '  <link rel="stylesheet" href="../theme-toggle.css">\n</head>')
        },
      },
    },
  ],
});
