import { defaultSitePhotos, defaultSiteSettings } from '@jardin-amores/core'
import { Outlet } from 'react-router'
import { AvisoPrivacidad } from '~/components/aviso-privacidad'
import { Encabezado } from '~/components/encabezado'
import { Pie } from '~/components/pie'
import { fetchSiteSettings, SiteContactProvider } from '~/site-contact'
import { fetchSitePhotos, SitePhotosProvider } from '~/site-photos'
import type { Route } from './+types/site-layout'

export async function loader() {
  try {
    const [siteSettings, sitePhotos] = await Promise.all([
      fetchSiteSettings(),
      fetchSitePhotos(),
    ])
    return { siteSettings, sitePhotos }
  } catch (error) {
    console.error('[site-layout loader]', error)
    return { siteSettings: defaultSiteSettings, sitePhotos: defaultSitePhotos }
  }
}

export default function SiteLayout({ loaderData }: Route.ComponentProps) {
  return (
    <SiteContactProvider settings={loaderData.siteSettings}>
      <SitePhotosProvider photos={loaderData.sitePhotos}>
        <Encabezado />
        <main id="contenido">
          <Outlet />
        </main>
        <Pie />
        <AvisoPrivacidad />
      </SitePhotosProvider>
    </SiteContactProvider>
  )
}
