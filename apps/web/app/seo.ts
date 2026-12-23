import { ogImageFor, site, siteUrl, type SitePhotos } from '@jardin-amores/core'
import { cloudinaryTransformUrl } from '@jardin-amores/media'

interface SeoInput {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

type MatchLike = { loaderData?: unknown } | undefined

export function sitePhotosFromMatches(
  matches: ReadonlyArray<MatchLike> | undefined,
): SitePhotos | undefined {
  if (!matches) return undefined
  for (const match of matches) {
    const data = match?.loaderData as { sitePhotos?: SitePhotos } | undefined
    if (data?.sitePhotos) return data.sitePhotos
  }
  return undefined
}

export function ogImageFromMatches(
  matches: ReadonlyArray<MatchLike> | undefined,
): string | undefined {
  const photos = sitePhotosFromMatches(matches)
  return photos ? ogImageFor(photos) : undefined
}

/** Meta tags comunes de cada página: título, descripción, canónica y Open Graph. */
export function seo({ title, description, path, image, noindex }: SeoInput) {
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`
  const url = siteUrl(path)
  const imageUrl = siteUrl(
    cloudinaryTransformUrl(image ?? '/img/og-default.jpg', { width: 1200 }),
  )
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
