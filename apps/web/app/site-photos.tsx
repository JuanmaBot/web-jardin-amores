import { createContext, useContext } from 'react'
import {
  defaultSitePhotos,
  getRepositories,
  mergeSitePhotos,
  type SitePhotos,
} from '@jardin-amores/core'

export async function fetchSitePhotos(): Promise<SitePhotos> {
  try {
    const repos = await getRepositories()
    return mergeSitePhotos(await repos.sitePhotos.get())
  } catch (error) {
    console.error('[site-photos]', error)
    return defaultSitePhotos
  }
}

const SitePhotosContext = createContext<SitePhotos>(defaultSitePhotos)

export function SitePhotosProvider({
  photos,
  children,
}: {
  photos: SitePhotos
  children: React.ReactNode
}) {
  return (
    <SitePhotosContext.Provider value={photos}>{children}</SitePhotosContext.Provider>
  )
}

export function useSitePhotos() {
  return useContext(SitePhotosContext)
}
