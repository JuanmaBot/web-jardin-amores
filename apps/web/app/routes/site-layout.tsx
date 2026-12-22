import { defaultSiteSettings } from '@jardin-amores/core'
import { Outlet } from 'react-router'
import { Encabezado } from '~/components/encabezado'
import { Pie } from '~/components/pie'
import { fetchSiteSettings, SiteContactProvider } from '~/site-contact'
import type { Route } from './+types/site-layout'

export async function loader() {
  try {
    return { siteSettings: await fetchSiteSettings() }
  } catch (error) {
    console.error('[site-layout loader]', error)
    return { siteSettings: defaultSiteSettings }
  }
}

export default function SiteLayout({ loaderData }: Route.ComponentProps) {
  return (
    <SiteContactProvider settings={loaderData.siteSettings}>
      <Encabezado />
      <main id="contenido">
        <Outlet />
      </main>
      <Pie />
    </SiteContactProvider>
  )
}
