import {
  BURIAL_CATALOG,
  COMPOSTING_CATALOG,
  CREMATION_CATALOG,
  PLANS_CATALOG,
} from '../catalog'
import { CLOUDINARY_SERVICE_STOCK } from '../service-cloudinary-urls'
import type { Service } from '../types'

/** Catálogo real enviado por el cliente. Los precios están en pesos argentinos. */
export const seedServices: Service[] = [
  {
    id: 'srv-cremacion',
    slug: 'cremacion',
    name: 'Cremación de mascotas',
    summary:
      'Cremación colectiva, sin devolución de cenizas, o individual, con devolución de cenizas, certificado y urna. El valor depende del peso.',
    description: [
      'Ofrecemos dos modalidades. En la cremación colectiva no hay devolución de cenizas. En la cremación individual se entregan las cenizas, un certificado y una urna.',
      'El precio se cotiza según el peso de la mascota: hasta 24 kilos o hasta 50 kilos. En el cotizador elegís el peso y la modalidad para ver el valor. El traslado se cotiza aparte, según la zona.',
      'Si tenés un plan previsional, la cobertura de cremación es sin devolución de cenizas y hasta 20 kilos. El detalle está en la página de planes previsionales.',
    ],
    includes: [
      'Cremación colectiva sin devolución de cenizas',
      'Cremación individual con devolución de cenizas, certificado y urna',
      'Cotización según peso: hasta 24 kg o hasta 50 kg',
      'Traslado cotizado aparte, según la zona',
    ],
    price: 190000,
    imageUrl: CLOUDINARY_SERVICE_STOCK['campo-atardecer'],
    imageAlt: 'Un árbol solitario en el campo al atardecer',
    active: true,
    position: 1,
    kind: 'cremation',
    purchasable: true,
    comingSoon: false,
    catalog: CREMATION_CATALOG,
  },
  {
    id: 'srv-sepultura',
    slug: 'sepultura-parque-memorial',
    name: 'Sepultura y parque memorial',
    summary:
      'Parcela individual premium, estándar o económica, o parcela compartida. El valor depende del tamaño y el peso.',
    description: [
      'La sepultura se realiza en el parque memorial. El valor depende del tamaño y el peso de la mascota, y del plan elegido: premium, estándar, económica o compartida.',
      'Para mascotas de hasta 3 kilos hay una tabla propia, equivalente al servicio compartido y al económico de mascotas de mayor peso.',
    ],
    includes: [
      'Plan A. Sepultura compartida',
      'Plan B. Sepultura individual económica',
      'Plan C. Sepultura individual estándar',
      'Plan D. Sepultura individual premium',
      'Tarifas para pequeñas mascotas de hasta 3 kilos',
    ],
    price: 65000,
    imageUrl: CLOUDINARY_SERVICE_STOCK['predio-jardin'],
    imageAlt:
      'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
    active: true,
    position: 2,
    kind: 'burial',
    purchasable: true,
    comingSoon: false,
    catalog: BURIAL_CATALOG,
  },
  {
    id: 'srv-planes',
    slug: 'planes-previsionales',
    name: 'Planes previsionales',
    summary:
      'Plan Individual a $50.000 por año y Plan Familiar a $300.000 en un solo pago. Sólo aplican para CABA.',
    description: [
      'El Plan Individual se paga una vez al año y cubre la sepultura del plan económico o la cremación sin devolución de cenizas, hasta 20 kilos, sin límite de edad.',
      'El Plan Familiar, para más de dos mascotas, se paga en un solo pago y cubre la sepultura del plan premium o la cremación sin devolución de cenizas, hasta 20 kilos, por un año y medio. Los planes sólo aplican para CABA.',
    ],
    includes: [
      'Plan Individual: $50.000 anuales',
      'Plan Familiar: $300.000 en un solo pago',
      'Sólo aplican para CABA',
    ],
    price: 50000,
    imageUrl: CLOUDINARY_SERVICE_STOCK['predio-sendero'],
    imageAlt:
      'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
    active: true,
    position: 3,
    kind: 'plans',
    purchasable: false,
    comingSoon: false,
    catalog: PLANS_CATALOG,
  },
  {
    id: 'srv-compostaje',
    slug: 'compostaje-ecologico',
    name: 'Compostaje ecológico',
    summary:
      'Próximamente, por permisos legales. Compostaje individual, con entrega de una planta conmemorativa y una matera personalizada.',
    description: [
      'El compostaje ecológico estará disponible cuando contemos con los permisos legales. Debe realizarse mediante instalaciones y operadores habilitados.',
      'Incluye el retiro de la mascota, un proceso de compostaje individual, la transformación mediante un proceso natural, la entrega de una planta conmemorativa y una matera personalizada con el nombre de la mascota.',
    ],
    includes: COMPOSTING_CATALOG.includes,
    price: 0,
    imageUrl: CLOUDINARY_SERVICE_STOCK['manos-plantando'],
    imageAlt:
      'Dos manos plantan un árbol joven en la tierra, entre flores silvestres',
    active: true,
    position: 4,
    kind: 'composting',
    purchasable: false,
    comingSoon: true,
    catalog: COMPOSTING_CATALOG,
  },
]
