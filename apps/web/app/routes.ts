import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes'

export default [
  layout('routes/site-layout.tsx', [
    index('routes/home.tsx'),
    route('servicios', 'routes/servicios.tsx'),
    route('servicios/:slug', 'routes/servicio.tsx'),
    route('el-predio', 'routes/el-predio.tsx'),
    route('homenajes', 'routes/homenajes.tsx'),
    route('homenajes/:slug', 'routes/homenaje.tsx'),
    route('planes-previsionales', 'routes/planes.tsx'),
    route('preguntas-frecuentes', 'routes/preguntas.tsx'),
    route('contacto', 'routes/contacto.tsx'),
    route('contratar/resultado', 'routes/contratar-resultado.tsx'),
    route('contratar/:servicio', 'routes/contratar.tsx'),
    route('api/mp/preference', 'routes/api.mp.preference.ts'),
    route('api/mp/verify', 'routes/api.mp.verify.ts'),
    route('terminos', 'routes/terminos.tsx'),
    route('privacidad', 'routes/privacidad.tsx'),
    route('arrepentimiento', 'routes/arrepentimiento.tsx'),
    route('*', 'routes/no-encontrada.tsx'),
  ]),
  route('pago-simulado', 'routes/pago-simulado.tsx'),
  route('sitemap.xml', 'routes/sitemap.ts'),
  route('robots.txt', 'routes/robots.ts'),
] satisfies RouteConfig
