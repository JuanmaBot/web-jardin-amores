import type { OrderStatus, Tribute } from './types'

const priceFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Argentina/Buenos_Aires',
})

const shortDateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'America/Argentina/Buenos_Aires',
})

export function formatPrice(amount: number): string {
  // Espacio duro entre el signo y el número: el precio nunca se corta en dos
  // líneas y el HTML del servidor coincide con el del navegador.
  return priceFormatter.format(amount).replace(/\s/g, '\u00a0')
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso))
}

export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(iso))
}

const dateTimeFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Argentina/Buenos_Aires',
})

export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso))
}

export function tributeYears(tribute: Pick<Tribute, 'yearFrom' | 'yearTo'>) {
  if (tribute.yearFrom && tribute.yearTo) {
    return `${tribute.yearFrom} – ${tribute.yearTo}`
  }
  return tribute.yearTo ? String(tribute.yearTo) : ''
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  pendiente_pago: 'Pago pendiente',
  pagada: 'Pagada',
  coordinada: 'Coordinada',
  realizada: 'Realizada',
  cancelada: 'Cancelada',
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
