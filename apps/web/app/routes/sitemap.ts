import { getRepositories, siteUrl } from '@jardin-amores/core'

export async function loader() {
  const repos = await getRepositories()
  const [serviceList, tributeList] = await Promise.all([
    repos.services.list(),
    repos.tributes.list(),
  ])
  const paths = [
    '/',
    '/servicios',
    ...serviceList.map((service) => `/servicios/${service.slug}`),
    '/el-predio',
    '/homenajes',
    ...tributeList.map((tribute) => `/homenajes/${tribute.slug}`),
    '/planes-previsionales',
    '/preguntas-frecuentes',
    '/contacto',
  ]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${siteUrl(path)}</loc></url>`).join('\n')}
</urlset>
`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
