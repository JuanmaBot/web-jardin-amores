import { vercelPreset } from '@vercel/react-router/vite'
import type { Config } from '@react-router/dev/config'

export default {
  ssr: true,
  presets: [vercelPreset()],
  // Páginas institucionales: HTML estático generado en el build.
  // Homenajes, contratación y certificados se renderizan en el servidor.
  prerender: [
    '/',
    '/servicios',
    '/servicios/inhumacion-individual',
    '/servicios/inhumacion-colectiva',
    '/servicios/cremacion',
    '/el-predio',
    '/planes-previsionales',
    '/preguntas-frecuentes',
    '/contacto',
    '/terminos',
    '/privacidad',
    '/arrepentimiento',
    '/robots.txt',
  ],
} satisfies Config
