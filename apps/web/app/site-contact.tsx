import { createContext, useContext, useMemo } from 'react'
import {
  defaultSiteSettings,
  getRepositories,
  mergeSiteSettings,
  type SiteSettings,
  whatsappUrlFor,
} from '@jardin-amores/core'

export type SiteContact = SiteSettings & {
  whatsappUrl(message?: string): string
  telHref: string
  mailtoHref: string
}

function toSiteContact(settings: SiteSettings): SiteContact {
  const merged = mergeSiteSettings(settings)
  return {
    ...merged,
    whatsappUrl(message?: string) {
      return whatsappUrlFor(merged, message)
    },
    telHref: `tel:+${merged.whatsapp}`,
    mailtoHref: `mailto:${merged.email}`,
  }
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const repos = await getRepositories()
  return mergeSiteSettings(await repos.siteSettings.get())
}

const SiteContactContext = createContext<SiteContact>(
  toSiteContact(defaultSiteSettings),
)

export function SiteContactProvider({
  settings,
  children,
}: {
  settings: SiteSettings
  children: React.ReactNode
}) {
  const contact = useMemo(() => toSiteContact(settings), [settings])
  return (
    <SiteContactContext.Provider value={contact}>{children}</SiteContactContext.Provider>
  )
}

export function useSiteContact() {
  return useContext(SiteContactContext)
}