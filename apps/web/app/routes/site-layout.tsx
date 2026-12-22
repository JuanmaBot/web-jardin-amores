import { Outlet } from 'react-router'
import { Encabezado } from '~/components/encabezado'
import { Pie } from '~/components/pie'
import { fetchSiteSettings, SiteContactProvider } from '~/site-contact'
import type { Route } from './+types/site-layout'

export async function loader() {
  const siteSettings = await fetchSiteSettings()
  return { siteSettings }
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
