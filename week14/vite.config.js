import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative, so the built dist/ folder also works on GitHub Pages.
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
  ],
});
