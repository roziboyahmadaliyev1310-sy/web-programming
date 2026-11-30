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
          const withTheme = html.includes('../theme-toggle.css')
            ? html
            : html.replace('</head>', '  <link rel="stylesheet" href="../theme-toggle.css">\n</head>')
          return withTheme
            .replaceAll('../theme-toggle.css', '../../theme-toggle.css')
            .replaceAll('../theme-toggle.js', '../../theme-toggle.js')
        },
      },
    },
  ],
});
