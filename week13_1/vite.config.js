import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      // Add the shared decoration layer (repo root decoration.css) to the built page.
      name: 'shared-decoration-stylesheet',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler: html => html.replace('</head>', '  <link rel="stylesheet" href="../../decoration.css">\n</head>'),
      },
    },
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
