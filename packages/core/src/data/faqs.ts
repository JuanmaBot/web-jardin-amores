import type { Faq } from '../types'

/** PENDIENTE: respuestas provisorias, a validar con el cliente. */
export const faqs: Faq[] = [
  {
    id: 'que-hago-ahora',
    question: 'Mi mascota acaba de fallecer. ¿Qué hago?',
    answer:
      'Escribinos por WhatsApp o llamanos. Te explicamos cómo cuidar su cuerpo mientras tanto y coordinamos el retiro o tu llegada al parque. No hace falta que tengas nada decidido antes de hablar con nosotros.',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'que-mascotas',
    question: '¿Qué mascotas reciben?',
    answer:
      'Perros y gatos, y también otras mascotas pequeñas y medianas: conejos, cobayos, hurones, aves y otras. Si tenés dudas sobre tu caso, consultanos.',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'retiro',
    question: '¿Retiran a mi mascota en mi casa o en la veterinaria?',
    answer:
      'Sí, en la Ciudad de Buenos Aires y el AMBA. El traslado se cotiza aparte según la zona y te pasamos el valor antes de confirmar.',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'diferencia',
    question: '¿Qué diferencia hay entre parcela individual y sector compartido?',
    answer:
      'En la sepultura individual la mascota tiene un espacio de descanso propio, con identificación. En la sepultura compartida descansa en un espacio colectivo de hasta 5 mascotas, con placa colectiva. El valor depende del plan y del peso.',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'visitas',
    question: '¿Puedo visitar el parque?',
    answer:
      'Sí. Podés venir a conocerlo antes de decidir y visitar a tu mascota cuando quieras dentro del horario de atención. Te pedimos que nos avises antes para recibirte.',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'pago',
    question: '¿Cómo se paga?',
    answer:
      'Podés contratar y pagar desde esta web con Mercado Pago, con tarjeta de crédito, débito o dinero en cuenta. Si necesitás otra forma de pago, escribinos.',
    sortOrder: 6,
    published: true,
  },
  {
    id: 'ecologico',
    question: '¿Por qué es un parque ecológico?',
    answer:
      'Porque la inhumación es directamente en tierra, sin materiales que no se degraden, y el predio se mantiene como un parque con árboles nativos. Más adelante vamos a sumar compostaje ecológico como una alternativa más.',
    sortOrder: 7,
    published: true,
  },
  {
    id: 'planes',
    question: '¿Puedo dejar pago el servicio con anticipación?',
    answer:
      'Sí. El Plan Individual cuesta $50.000 por año y cubre sepultura del plan económico o cremación sin devolución de cenizas hasta 20 kilos, sin límite de edad. El Plan Familiar cuesta $300.000 en un solo pago. Los planes se pagan en un solo pago anual y sólo aplican para CABA. El detalle está en la página de planes previsionales.',
    sortOrder: 8,
    published: true,
  },
]