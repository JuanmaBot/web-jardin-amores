import { site, siteUrl } from '@jardin-amores/core'

interface SeoInput {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

/** Meta tags comunes de cada página: título, descripción, canónica y Open Graph. */
export function seo({ title, description, path, image, noindex }: SeoInput) {
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`
  const url = siteUrl(path)
  const imageUrl = siteUrl(image ?? '/img/og-default.jpg')
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: 'es_AR' },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: imageUrl },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
  ]
}
