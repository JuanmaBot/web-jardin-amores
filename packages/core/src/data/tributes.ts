import copito from '../assets/homenaje-copito.webp'
import lola from '../assets/homenaje-lola.webp'
import mora from '../assets/homenaje-mora.webp'
import pampa from '../assets/homenaje-pampa.webp'
import simon from '../assets/homenaje-simon.webp'
import tango from '../assets/homenaje-tango.webp'
import type { Tribute } from '../types'

/**
 * Homenajes de ejemplo para la demo. Las mascotas, las familias y las fotos
 * son ficticias: hay que borrarlos antes de publicar el sitio.
 */
export const seedTributes: Tribute[] = [
  {
    id: 'trb-mora',
    slug: 'mora',
    petName: 'Mora',
    species: 'Perra',
    yearFrom: 2011,
    yearTo: 2026,
    epitaph: 'Quince años esperándonos en la puerta.',
    story: [
      'Llegó en una caja de zapatos un invierno, y nunca más hubo una llegada a casa sin ella del otro lado de la puerta.',
      'Le gustaba el sol de la tarde en el patio, robar medias y acompañar cada mate. Nos enseñó a caminar más despacio.',
      'Gracias por tanto, Morita. El jardín te queda hermoso.',
    ],
    family: 'Familia Benítez',
    photos: [
      { id: 'ph-mora', url: mora, alt: 'Mora, una perra negra de hocico canoso, echada en el pasto del patio' },
    ],
    published: true,
    featured: true,
    orderId: 'ord-0003',
    createdAt: '2026-12-07T18:00:00.000Z',
  },
  {
    id: 'trb-simon',
    slug: 'simon',
    petName: 'Simón',
    species: 'Gato',
    yearFrom: 2013,
    yearTo: 2026,
    epitaph: 'El dueño de la ventana y de toda la casa.',
    story: [
      'Simón elegía cada mañana el mismo rincón de la ventana y desde ahí supervisaba el barrio.',
      'Fue compañero de estudio, de mudanzas y de domingos de lluvia. La casa está más callada sin su ronroneo.',
    ],
    family: 'Martín y Ana',
    photos: [
      { id: 'ph-simon', url: simon, alt: 'Simón, un gato naranja, sentado al sol en una ventana junto a una planta' },
    ],
    published: true,
    featured: true,
    orderId: 'ord-0002',
    createdAt: '2026-12-06T12:00:00.000Z',
  },
  {
    id: 'trb-copito',
    slug: 'copito',
    petName: 'Copito',
    species: 'Conejo',
    yearFrom: 2019,
    yearTo: 2026,
    epitaph: 'Tan chiquito, y ocupaba toda la casa.',
    story: [
      'Copito fue el primer amigo de los chicos. Aprendieron con él a cuidar, a tener paciencia y a hablar bajito.',
      'Ahora descansa entre tréboles, como le gustaba.',
    ],
    family: 'Familia Fernández',
    photos: [
      { id: 'ph-copito', url: copito, alt: 'Copito, un conejo blanco de orejas grises, entre tréboles' },
    ],
    published: true,
    featured: true,
    orderId: 'ord-0001',
    createdAt: '2026-11-30T19:00:00.000Z',
  },
  {
    id: 'trb-lola',
    slug: 'lola',
    petName: 'Lola',
    species: 'Perra',
    yearFrom: 2012,
    yearTo: 2025,
    epitaph: 'No hubo verano sin ella en el río.',
    story: [
      'A Lola la encontramos en la ruta y decidió que éramos su familia antes de que nosotros lo supiéramos.',
      'Trece veranos de río, de arena en el auto y de alegría sin motivo.',
    ],
    family: 'Los Acosta',
    photos: [
      { id: 'ph-lola', url: lola, alt: 'Lola, una perra color miel, parada en la orilla del río' },
    ],
    published: true,
    featured: false,
    orderId: null,
    createdAt: '2026-11-20T15:00:00.000Z',
  },
  {
    id: 'trb-tango',
    slug: 'tango',
    petName: 'Tango',
    species: 'Gato',
    yearFrom: 2007,
    yearTo: 2026,
    epitaph: 'Diecinueve años de siestas compartidas.',
    story: [
      'Tango acompañó a la abuela Elsa casi veinte años. Dormían la siesta juntos, cada uno en su lado del sillón.',
      'Lo despedimos con su manta preferida.',
    ],
    family: 'Elsa y sus nietos',
    photos: [
      { id: 'ph-tango', url: tango, alt: 'Tango, un gato gris y blanco de pelo largo, dormido sobre una manta tejida' },
    ],
    published: true,
    featured: false,
    orderId: null,
    createdAt: '2026-11-12T15:00:00.000Z',
  },
  {
    id: 'trb-pampa',
    slug: 'pampa',
    petName: 'Pampa',
    species: 'Perra',
    yearFrom: 2014,
    yearTo: 2026,
    epitaph: 'Corría como si el campo entero fuera suyo.',
    story: [
      'Pampa nació en el campo y nunca dejó de correr. Juntaba a las gallinas, a los chicos y a las visitas.',
      'Vuelve a la tierra que tanto caminó.',
    ],
    family: 'Familia Iriarte',
    photos: [
      { id: 'ph-pampa', url: pampa, alt: 'Pampa, una border collie blanca y negra, sentada entre pastos altos' },
    ],
    published: true,
    featured: false,
    orderId: null,
    createdAt: '2026-11-03T15:00:00.000Z',
  },
]
