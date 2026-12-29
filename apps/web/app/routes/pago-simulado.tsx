import { redirect } from 'react-router'

export function loader() {
  throw redirect('/servicios')
}

export default function PagoSimulado() {
  return null
}
