import type { Service } from '../types'

/**
 * PENDIENTE: precios y detalle de lo que incluye cada servicio son de ejemplo.
 * El cliente los edita desde el admin (Servicios y precios).
 */
export const seedServices: Service[] = [
  {
    id: 'srv-individual',
    slug: 'inhumacion-individual',
    name: 'Inhumación en parcela individual',
    summary:
      'Un lugar propio en el jardín, señalado con su nombre, al que podés volver cuando quieras.',
    description: [
      'Tu mascota descansa en una parcela propia dentro del parque. La señalamos con su nombre y queda registrada, para que siempre sepas dónde está.',
      'La despedida la hacemos con vos. Podés venir con tu familia, quedarte el tiempo que necesites y volver a visitarla cualquier día del año.',
    ],
    includes: [
      'Parcela individual señalada con su nombre',
      'Despedida con la familia en el parque',
      'Registro de la ubicación de la parcela',
      'Visitas libres en el horario del parque',
      'Homenaje en nuestra web, si querés compartirlo',
    ],
    price: 420000,
    imageUrl: '/img/predio-jardin-1200.webp',
    imageAlt:
      'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
    active: true,
    position: 1,
  },
  {
    id: 'srv-colectiva',
    slug: 'inhumacion-colectiva',
    name: 'Inhumación en sector compartido',
    summary:
      'Descansa en tierra junto a otras mascotas, en un sector arbolado del parque. La opción más accesible.',
    description: [
      'Tu mascota vuelve a la tierra en un sector del parque que comparte con otras mascotas, entre árboles nativos.',
      'Es la alternativa más económica y recibe el mismo cuidado. Podés acompañarnos en la despedida y visitar el sector cuando quieras.',
    ],
    includes: [
      'Inhumación en el sector compartido del parque',
      'Despedida con la familia, si querés acompañar',
      'Visitas libres al sector en el horario del parque',
      'Homenaje en nuestra web, si querés compartirlo',
    ],
    price: 180000,
    imageUrl: '/img/predio-sendero-1200.webp',
    imageAlt:
      'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
    active: true,
    position: 2,
  },
  {
    id: 'srv-cremacion',
    slug: 'cremacion',
    name: 'Cremación',
    summary:
      'Cremación con entrega de las cenizas a la familia, o su descanso en el jardín.',
    description: [
      'Realizamos la cremación y te entregamos las cenizas para que las conserves o las lleves al lugar que elijas.',
      'Si preferís, las cenizas pueden quedarse en el parque, en un sector pensado para eso.',
    ],
    includes: [
      'Cremación de tu mascota',
      'Entrega de las cenizas en una urna sencilla',
      'Posibilidad de dejar las cenizas en el parque',
      'Homenaje en nuestra web, si querés compartirlo',
    ],
    price: 260000,
    imageUrl: '/img/campo-atardecer-1400.webp',
    imageAlt: 'Un árbol solitario en el campo al atardecer',
    active: true,
    position: 3,
  },
]
