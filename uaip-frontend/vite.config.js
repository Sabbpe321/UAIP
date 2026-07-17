import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
  },
  server: {
    host: '0.0.0.0',
    port: 9003,
    open: false,
    allowedHosts: ['www.uaip.co.in', 'uaip.co.in'],
  },
})
