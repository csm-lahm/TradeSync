import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The API's "http" launch profile (Properties/launchSettings.json in the API project).
const apiUrl = process.env.TRADESYNC_API_URL ?? 'http://localhost:5104'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // fail loudly instead of silently moving ports, so the browser URL in .vscode/launch.json stays right
    proxy: {
      // The frontend calls /api/items?...; the dev server forwards it to http://localhost:5104/items?...
      // Same origin from the browser's point of view, so the API needs no CORS setup in development.
      '/api': {
        target: apiUrl,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
