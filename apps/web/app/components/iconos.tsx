import type { SVGProps } from 'react'

function Base(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1.25em"
      height="1.25em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  )
}

export function IconoWhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8 19.2l-4.5 1.3Z" />
      <path d="M9 8.6c-.2 1.2.5 2.8 1.9 4.2s3 2.200 4.300 2c.6-.1 1.200-.7 1.300-1.300l-1.900-1.100-.9.800c-.8-.3-1.900-1.300-2.300-2.200l.8-.9-1.100-1.900c-.6.1-1.200.6-1.300 1.400Z" />
    </Base>
  )
}

export function IconoTelefono(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M5 4h3.500l1.500 4-2 1.500a11 11 0 0 0 6.500 6.500L16 14l4 1.500V19a1.500 1.500 0 0 1-1.600 1.500A16 16 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4Z" />
    </Base>
  )
}

export function IconoCorreo(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.500 7 8.500 6.500L20.500 7" />
    </Base>
  )
}

export function IconoLugar(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11Z" />
      <circle cx="12" cy="10" r="2.300" />
    </Base>
  )
}

export function IconoReloj(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 7.500V12l3 2" />
    </Base>
  )
}

export function IconoMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M4 8h16M4 16h16" />
    </Base>
  )
}

export function IconoCerrar(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Base>
  )
}

export function IconoMas(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="M12 5v14M5 12h14" />
    </Base>
  )
}

export function IconoCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <Base {...props}>
      <path d="m5 12.500 4.500 4.500L19 7.500" />
    </Base>
  )
}
