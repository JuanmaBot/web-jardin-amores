import {
  defaultLegalPages,
  getRepositories,
  interpolateLegalPage,
  mergeLegalPage,
  site,
} from '@jardin-amores/core'
import { Legal } from '~/components/legal'
import { useSiteContact } from '~/site-contact'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/terminos'

export async function loader() {
  try {
    const repos = await getRepositories()
    return { page: await repos.legalPages.get('terminos') }
  } catch (error) {
    console.error('[terminos loader]', error)
    return { page: mergeLegalPage('terminos', defaultLegalPages.terminos) }
  }
}

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Términos y condiciones',
    description: `Condiciones de contratación de los servicios de ${site.name}.`,
    path: '/terminos',
    image: ogImageFromMatches(matches),
  })
}

export default function Terminos({ loaderData }: Route.ComponentProps) {
  const contact = useSiteContact()
  const page = interpolateLegalPage(
    loaderData.page ?? mergeLegalPage('terminos', defaultLegalPages.terminos),
    contact.email,
  )
  return (
    <Legal
      title={page.title}
      notice={page.notice || undefined}
      sections={page.sections}
    />
  )
}
