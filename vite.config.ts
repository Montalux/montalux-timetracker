import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { rmSync } from 'node:fs'

// Cloudflare Pages sets CF_PAGES=1 during the build. While both hosts run in
// parallel, GitHub Pages keeps the sub-path and its 404.html redirect, while
// Cloudflare serves from / and needs no 404.html (its presence disables the SPA fallback).
const onCloudflare = process.env.CF_PAGES === '1'

export default defineConfig({
  base: onCloudflare ? '/' : '/montalux-timetracker/',
  plugins: [
    react(),
    tailwindcss(),
    onCloudflare && {
      name: 'drop-github-pages-404',
      closeBundle() {
        rmSync('dist/404.html', { force: true })
      },
    },
  ],
})
