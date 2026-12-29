import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'

export type CotizadorPesoMarca = {
  kg: number
  label: string
}

export type CotizadorPesoRango = {
  min: number
  max: number
}

const POSITION_MAX = 1000
const SMOOTH_ALPHA = 0.09

function formatRangoLectura(rango: CotizadorPesoRango): string {
  const { min, max } = rango
  if (min === max) {
    return `${min} ${min === 1 ? 'kilo' : 'kilos'} aprox.`
  }
  return `Entre ${min} y ${max} kilos aprox.`
}

function formatRangoAria(rango: CotizadorPesoRango): string {
  return formatRangoLectura(rango).replace(' aprox.', '')
}

function uniqueSorted(values: number[]): number[] {
  return [...new Set(values)].sort((a, b) => a - b)
}

function sliderStops(
  min: number,
  max: number,
  marcas: CotizadorPesoMarca[],
): number[] {
  const stops = uniqueSorted([min, max, ...marcas.map((marca) => marca.kg)]).filter(
    (kg) => kg >= min && kg <= max,
  )
  return stops.length >= 2 ? stops : [min, max]
}

function kgToRatio(kg: number, stops: number[]): number {
  if (kg <= stops[0]) return 0
  const last = stops[stops.length - 1]
  if (kg >= last) return 1
  const segments = stops.length - 1
  for (let i = 0; i < segments; i += 1) {
    const from = stops[i]
    const to = stops[i + 1]
    if (kg <= to) {
      const t = to === from ? 0 : (kg - from) / (to - from)
      return (i + t) / segments
    }
  }
  return 1
}

function snapKg(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(value)))
}

function ratioToRawKg(ratio: number, stops: number[]): number {
  const clamped = Math.min(1, Math.max(0, ratio))
  const segments = stops.length - 1
  const x = clamped * segments
  const i = Math.min(Math.floor(x), segments - 1)
  const t = x - i
  return stops[i] + t * (stops[i + 1] - stops[i])
}

function ratioToKg(
  ratio: number,
  stops: number[],
  min: number,
  max: number,
): number {
  return snapKg(ratioToRawKg(ratio, stops), min, max)
}

function useSmoothedScalar(target: number | null, alpha = SMOOTH_ALPHA): number | null {
  const [smooth, setSmooth] = useState<number | null>(target)
  const targetRef = useRef(target)
  const smoothRef = useRef<number | null>(target)

  useEffect(() => {
    targetRef.current = target
    if (target == null) {
      smoothRef.current = null
      setSmooth(null)
      return
    }
    if (smoothRef.current == null) {
      smoothRef.current = target
      setSmooth(target)
    }

    let frame = 0
    const tick = () => {
      const nextTarget = targetRef.current
      if (nextTarget == null) return

      const current = smoothRef.current ?? nextTarget
      const delta = nextTarget - current
      if (Math.abs(delta) < 0.004) {
        smoothRef.current = nextTarget
        setSmooth(nextTarget)
        return
      }

      const next = current + delta * alpha
      smoothRef.current = next
      setSmooth(next)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, alpha])

  return smooth
}

export function CotizadorPeso({
  min,
  max,
  step = 1,
  value,
  onChange,
  onPreview,
  marcas,
  caption,
  rangoParaKg,
}: {
  min: number
  max: number
  step?: number
  value: number | null
  onChange: (kg: number) => void
  onPreview?: (kg: number | null) => void
  marcas: CotizadorPesoMarca[]
  caption?: string
  rangoParaKg?: (kg: number) => CotizadorPesoRango | null
}) {
  const id = useId()
  const chosen = value != null
  const shown = value ?? min
  const stops = sliderStops(min, max, marcas)
  const committedRatio = chosen ? kgToRatio(shown, stops) : 0

  const [dragging, setDragging] = useState(false)
  const [dragRatio, setDragRatio] = useState<number | null>(null)
  const dragRatioRef = useRef<number | null>(null)

  const displayRatio =
    dragging && dragRatio != null ? dragRatio : committedRatio
  const smoothRatio =
    useSmoothedScalar(dragging ? null : committedRatio) ?? displayRatio

  const pct = (dragging ? displayRatio : smoothRatio) * 100
  const position = Math.round(displayRatio * POSITION_MAX)

  const lecturaKg =
    dragging && dragRatio != null
      ? ratioToKg(dragRatio, stops, min, max)
      : chosen
        ? shown
        : min

  const rangoLectura = rangoParaKg ? rangoParaKg(lecturaKg) : null

  function emitPreview(kg: number | null) {
    onPreview?.(kg)
  }

  function commitKg(kg: number) {
    const snapped = snapKg(kg, min, max)
    onChange(snapped)
    emitPreview(null)
  }

  function updateDragFromRaw(raw: string) {
    const next = Number(raw)
    if (!Number.isFinite(next)) return
    const ratio = next / POSITION_MAX
    dragRatioRef.current = ratio
    setDragRatio(ratio)
    const kg = ratioToKg(ratio, stops, min, max)
    emitPreview(kg)
  }

  function finishDrag() {
    const ratio = dragRatioRef.current
    setDragging(false)
    setDragRatio(null)
    dragRatioRef.current = null
    if (ratio != null) {
      commitKg(ratioToRawKg(ratio, stops))
    }
  }

  function onPointerDown(event: PointerEvent<HTMLInputElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    updateDragFromRaw(event.currentTarget.value)
  }

  function onPointerUp(event: PointerEvent<HTMLInputElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    finishDrag()
  }

  function onPointerCancel(event: PointerEvent<HTMLInputElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setDragging(false)
    setDragRatio(null)
    dragRatioRef.current = null
    emitPreview(null)
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const current = chosen ? shown : null
    const delta = step
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      commitKg(current == null ? min : current + delta)
      return
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      commitKg(current == null ? min : current - delta)
      return
    }
    if (event.key === 'Home') {
      event.preventDefault()
      commitKg(min)
      return
    }
    if (event.key === 'End') {
      event.preventDefault()
      commitKg(max)
      return
    }
    if (event.key === 'PageUp') {
      event.preventDefault()
      const next = stops.find((stop) => stop > (current ?? min - delta))
      commitKg(next ?? max)
      return
    }
    if (event.key === 'PageDown') {
      event.preventDefault()
      const previous = [...stops]
        .reverse()
        .find((stop) => stop < (current ?? max + delta))
      commitKg(previous ?? min)
    }
  }

  const ariaNow = Math.round(lecturaKg)
  const ariaText =
    rangoLectura != null
      ? formatRangoAria(rangoLectura)
      : `${ariaNow} ${ariaNow === 1 ? 'kilo' : 'kilos'}`

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-ui font-semibold text-bosque">
          Peso de la mascota
        </label>
        <p
          className="display peso-lectura text-h3 text-bosque tabular-nums text-right"
          aria-hidden="true"
        >
          <span className="peso-lectura-rango text-ui font-sans font-semibold leading-snug">
            {rangoLectura != null
              ? formatRangoLectura(rangoLectura)
              : formatRangoLectura({ min: lecturaKg, max: lecturaKg })}
          </span>
        </p>
      </div>

      <div className="peso-slider-caja">
        <input
          id={id}
          className="peso-slider"
          type="range"
          min={0}
          max={POSITION_MAX}
          step={1}
          value={position}
          data-vacio={chosen || dragging || lecturaKg === min ? undefined : 'true'}
          data-dragging={dragging ? 'true' : undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={ariaNow}
          aria-valuetext={ariaText}
          style={{ '--peso-pct': `${pct}%` } as CSSProperties}
          onInput={(event) => {
            if (!dragging) setDragging(true)
            updateDragFromRaw(event.currentTarget.value)
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onKeyDown={onKeyDown}
        />
        <div className="peso-slider-marcas" aria-hidden="true">
          {marcas.map((marca) => (
            <span
              key={marca.kg}
              className="peso-slider-marca"
              style={{ left: `${kgToRatio(marca.kg, stops) * 100}%` }}
            >
              {marca.label}
            </span>
          ))}
        </div>
      </div>

      <p className="text-small text-tinta-suave" aria-live="polite">
        {caption ??
          (chosen || dragging
            ? rangoLectura != null
              ? formatRangoLectura(rangoLectura)
              : undefined
            : 'Deslizá para indicar el peso. Según el tramo, te mostramos las opciones que corresponden.')}
      </p>
    </div>
  )
}