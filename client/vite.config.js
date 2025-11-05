import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Not recommended for production use
  // only for development to avoid CORS issues
  // server: {
  //   proxy: {
  //     '/api': 'http://localhost:5000',
  //     changeOrigin: true,
  //   }
  // }
})
