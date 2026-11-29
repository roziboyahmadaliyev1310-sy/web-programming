import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // This app is hosted from the repository's /week11-2/ subdirectory on Pages.
  // Relative asset URLs also keep local and preview builds working.
  base: './',
  plugins: [react()],
})
