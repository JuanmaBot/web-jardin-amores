import { vercelPreset } from '@vercel/react-router/vite'
import type { Config } from '@react-router/dev/config'

export default {
  ssr: true,
  presets: [vercelPreset()],
  // Sin prerender en build: con loaders async (Supabase) el paso de datos devolvía 500.
  // SSR en runtime en Vercel sigue activo (`ssr: true`).
  prerender: [],
} satisfies Config
