import michi from '../assets/homenaje-michi.webp'
import nina from '../assets/homenaje-nina.webp'
import rocky from '../assets/homenaje-rocky.webp'
import type { Tribute } from '../types'

/**
 * Homenajes de ejemplo para mock y documentación. Mascotas, familias y textos
 * son ficticios; las fotos son de referencia (Unsplash). Reemplazar antes de producción.
 */
export const seedTributes: Tribute[] = [
  {
    id: 'trb-nina',
    slug: 'nina',
    petName: 'Nina',
    species: 'Perra',
    yearFrom: 2011,
    yearTo: 2025,
    epitaph: 'Catorce inviernos de cola que no paraba de moverse.',
    story: [
      'Nina llegó de un refugio en Quilmes con las orejas caídas y una paciencia enorme. Se adaptó al depto, al ascensor y a los nietos que la abrazaban sin avisar.',
      'Cada vuelta de la cuadra era un ritual: olía cada palmera de la vereda como si fuera la primera vez. En casa esperaba el mate de la tarde junto al sillón.',
      'La despedimos con su correa favorita y con el agradecimiento silencioso de una familia que nunca estuvo sola.',
    ],
    family: 'Silvia y Pablo',
    photos: [
      {
        id: 'ph-nina',
        url: nina,
        alt: 'Nina, una perra marrón clara de mirada tranquila, sentada al sol en el pasto',
      },
    ],
    published: true,
    featured: true,
    orderId: null,
    createdAt: '2026-12-18T14:00:00.000Z',
  },
  {
    id: 'trb-michi',
    slug: 'michi',
    petName: 'Michi',
    species: 'Gato',
    yearFrom: 2015,
    yearTo: 2026,
    epitaph: 'El rey del escritorio y de las cajas de zapatos.',
    story: [
      'Michi apareció en el patio un día de lluvia. Era chiquito, hambriento y muy decidido a quedarse.',
      'Pasó los años supervisando el teletrabajo, durmiendo sobre el teclado y maullando bajito cuando llegábamos.',
      'Gracias por cada mañana compartida, gordito.',
    ],
    family: 'Valeria y Tomás',
    photos: [
      {
        id: 'ph-michi',
        url: michi,
        alt: 'Michi, un gato atigrado naranja y blanco, mirando a cámara desde una mesa',
      },
    ],
    published: true,
    featured: true,
    orderId: null,
    createdAt: '2026-12-12T11:30:00.000Z',
  },
  {
    id: 'trb-rocky',
    slug: 'rocky',
    petName: 'Rocky',
    species: 'Perra',
    yearFrom: 2009,
    yearTo: 2026,
    epitaph: 'Diecisiete años de lealtad sin condiciones.',
    story: [
      'Rocky creció con los hijos de la familia Ibarra. Los acompañó en mudanzas, en exámenes y en los domingos de asado.',
      'Era mediana, fuerte y mansísima con los más chicos. Le encantaba el agua aunque nunca entendió bien la pileta.',
      'Vuelve al jardín que tanto visitó en las tardes de su vida.',
    ],
    family: 'Familia Ibarra',
    photos: [
      {
        id: 'ph-rocky',
        url: rocky,
        alt: 'Rocky, una perra de pelo corto color canela, parada en un sendero entre árboles',
      },
    ],
    published: true,
    featured: false,
    orderId: null,
    createdAt: '2026-12-05T16:45:00.000Z',
  },
]