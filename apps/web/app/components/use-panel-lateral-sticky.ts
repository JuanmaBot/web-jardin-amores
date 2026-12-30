import { useEffect, useRef } from 'react'

const LG_MIN_PX = 64 * 16
const HEADER_TOP_REM = 8
const BOTTOM_GAP_REM = 1.5

function remPx() {
  return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
}

function bottomInsetPx() {
  const aviso = document.querySelector('.aviso-privacidad')
  if (aviso instanceof HTMLElement) {
    return aviso.getBoundingClientRect().height + 0.75 * remPx()
  }
  return BOTTOM_GAP_REM * remPx()
}

/** Ajusta `--panel-sticky-top` para paneles cortos (top 8rem) o altos (top negativo hasta leer todo). */
function syncPanelStickyTop(el: HTMLElement) {
  if (window.matchMedia(`(min-width: ${LG_MIN_PX}px)`).matches === false) {
    el.style.removeProperty('--panel-sticky-top')
    return
  }

  const headerTop = HEADER_TOP_REM * remPx()
  const bottomGap = bottomInsetPx()
  const viewport = window.visualViewport?.height ?? window.innerHeight
  const panelHeight = el.getBoundingClientRect().height

  const top =
    panelHeight + headerTop + bottomGap <= viewport
      ? headerTop
      : viewport - panelHeight - bottomGap

  el.style.setProperty('--panel-sticky-top', `${top}px`)
}

/** Ref para el contenedor `.panel-lateral` en desktop (sticky sin scroll interno). */
export function usePanelLateralSticky() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const run = () => syncPanelStickyTop(el)

    run()

    const panelRo = new ResizeObserver(run)
    panelRo.observe(el)

    const mutationRo = new MutationObserver(run)
    mutationRo.observe(el, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    })

    const mq = window.matchMedia(`(min-width: ${LG_MIN_PX}px)`)
    mq.addEventListener('change', run)
    window.addEventListener('resize', run)
    window.visualViewport?.addEventListener('resize', run)

    let avisoRo: ResizeObserver | undefined
    const watchAviso = () => {
      const aviso = document.querySelector('.aviso-privacidad')
      if (aviso instanceof HTMLElement) {
        avisoRo?.disconnect()
        avisoRo = new ResizeObserver(run)
        avisoRo.observe(aviso)
      }
    }
    watchAviso()
    const avisoMo = new MutationObserver(() => {
      watchAviso()
      run()
    })
    avisoMo.observe(document.body, { childList: true, subtree: true })

    return () => {
      panelRo.disconnect()
      mutationRo.disconnect()
      avisoRo?.disconnect()
      avisoMo.disconnect()
      mq.removeEventListener('change', run)
      window.removeEventListener('resize', run)
      window.visualViewport?.removeEventListener('resize', run)
      el.style.removeProperty('--panel-sticky-top')
    }
  }, [])

  return ref
}