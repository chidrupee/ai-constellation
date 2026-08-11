import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Read backend URL from env (optional). When not set, the dev server will proxy
// requests to the default localhost:8000 backend.
const backendUrl = process.env.VITE_API_URL || 'http://localhost:8000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy the /run endpoint to the backend to avoid CORS during local dev.
      '/run': {
        target: backendUrl,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path,
      },
      // Proxy the /health endpoint for backend health checks.
      '/health': {
        target: backendUrl,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path,
      },
    },
  },
})
