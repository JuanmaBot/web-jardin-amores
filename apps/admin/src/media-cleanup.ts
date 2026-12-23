import type { Repositories } from '@jardin-amores/core'
import {
  deleteOwnedCloudinaryAsset,
  isOwnedCloudinaryUrl,
} from '@jardin-amores/media'

async function urlStillUsed(
  repos: Repositories,
  url: string,
): Promise<boolean> {
  const [photos, services, tributes] = await Promise.all([
    repos.sitePhotos.get(),
    repos.services.list({ includeInactive: true }),
    repos.tributes.list({ includeUnpublished: true }),
  ])
  if (Object.values(photos).some((photo) => photo.imageUrl.trim() === url)) {
    return true
  }
  if (services.some((service) => service.imageUrl.trim() === url)) return true
  return tributes.some((tribute) =>
    tribute.photos.some((photo) => photo.url.trim() === url),
  )
}

/** Borra el asset anterior si ya no lo usa ninguna foto del sitio, servicio u homenaje. */
export async function releaseUnusedCloudinaryUrl(
  repos: Repositories,
  previousUrl: string,
  nextUrl = '',
): Promise<void> {
  const previous = previousUrl.trim()
  const next = nextUrl.trim()
  if (!previous || previous === next) return
  if (!isOwnedCloudinaryUrl(previous)) return
  if (await urlStillUsed(repos, previous)) return
  await deleteOwnedCloudinaryAsset(previous)
}
