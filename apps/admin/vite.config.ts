import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const adminDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  publicDir: path.resolve(adminDir, '../web/public'),
  plugins: [tailwindcss(), react()],
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router'],
  },
})
