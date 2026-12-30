import { useSiteContact } from '~/site-contact'

export function EnlacesSociales({
  linkClassName,
  empty = null,
}: {
  linkClassName: string
  empty?: React.ReactNode
}) {
  const { socials } = useSiteContact()
  if (!socials.length) return empty

  return (
    <nav aria-label="Redes y ubicación">
      <ul className="flex flex-col">
        {socials.map((link) => (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
