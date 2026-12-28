import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Built locally and committed as static files to /admin-react in the main
// site repo (that Vercel project has no build step of its own), so the base
// path must match where the built files are actually served from.
export default defineConfig({
  base: '/admin-react/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../admin-react',
    emptyOutDir: true,
  },
})
