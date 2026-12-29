import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  server: {
    // Túneles HTTPS (ngrok) para que Mercado Pago pueda devolver al sitio.
    allowedHosts: true,
  },
  resolve: {
    tsconfigPaths: true,
    dedupe: ['react', 'react-dom', 'react-router'],
  },
  ssr: {
    // Los paquetes del monorepo se consumen como código fuente TypeScript.
    noExternal: [
      '@jardin-amores/core',
      '@jardin-amores/media',
      '@jardin-amores/supabase',
      '@jardin-amores/ui',
    ],
    external: ['mercadopago'],
  },
})
