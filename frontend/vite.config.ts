import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: '/~mpthesis/',
  plugins: [react(), svgr()],
  resolve: {
    alias: {
      '@Shared': path.resolve(__dirname, '../Shared')
    }
  }
})
