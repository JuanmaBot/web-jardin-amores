import { siteUrl } from '@jardin-amores/core'

export function loader() {
  const body = `User-agent: *
Allow: /
Disallow: /contratar/
Disallow: /pago-simulado

Sitemap: ${siteUrl('/sitemap.xml')}
`
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
