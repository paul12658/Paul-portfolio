import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' keeps asset paths relative, so the same build works on
// GitHub Pages (project sites live under /repo-name/) and on Render.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
