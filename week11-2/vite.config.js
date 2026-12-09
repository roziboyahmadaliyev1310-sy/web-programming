import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // This app is hosted from the repository's /week11-2/ subdirectory on Pages.
  // Relative asset URLs also keep local and preview builds working.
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
          const css = '<link rel="stylesheet" href="../../theme-toggle.css">'
          const script = '<script src="../../theme-toggle.js"></script>'
          html = html
            .replace(/\s*<link rel="stylesheet" href="(?:\.\.\/)+theme-toggle\.css">/g, '')
            .replace(/\s*<script src="(?:\.\.\/)+theme-toggle\.js"><\/script>/g, '')
          return html.replace('</head>', `  ${css}\n  ${script}\n</head>`)
        },
      },
    },
  ],
})
