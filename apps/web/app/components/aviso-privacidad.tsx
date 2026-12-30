import { useEffect, useId, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import { Button } from '@jardin-amores/ui'

const STORAGE_KEY = 'jda:privacy-notice'

function alreadyAccepted() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'accepted'
  } catch {
    return false
  }
}

/** Aviso de privacidad. Se cierra al aceptar y no vuelve a aparecer. */
function subscribePrivacyNotice(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange)
  return () => window.removeEventListener('storage', onStoreChange)
}

export function AvisoPrivacidad() {
  const titleId = useId()
  const needsNotice = useSyncExternalStore(
    subscribePrivacyNotice,
    () => !alreadyAccepted(),
    () => false,
  )
  const [dismissed, setDismissed] = useState(false)
  const visible = needsNotice && !dismissed

  useEffect(() => {
    if (!visible) return
    const previous = document.body.style.paddingBottom
    document.body.style.paddingBottom = '7.5rem'
    return () => {
      document.body.style.paddingBottom = previous
    }
  }, [visible])

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted')
    } catch {
      // Si el navegador bloquea el almacenamiento, igual cerramos el aviso.
    }
    setDismissed(true)
  }

  if (!visible) return null

  return (
    <div
      role="region"
      aria-labelledby={titleId}
      className="aviso-privacidad fixed inset-x-0 bottom-0 z-40 border-t border-borde-suave bg-papel/95 px-4 py-4 shadow-suave backdrop-blur-sm pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="pagina flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p id={titleId} className="max-w-[62ch] text-tinta">
          Al navegar en este sitio aceptás nuestra{' '}
          <Link to="/privacidad" className="enlace">
            política de privacidad
          </Link>
          .
        </p>
        <Button type="button" size="sm" onClick={accept} className="self-start md:self-auto">
          Aceptar
        </Button>
      </div>
    </div>
  )
}
