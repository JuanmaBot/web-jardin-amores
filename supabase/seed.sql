-- Datos de desarrollo local (servicios de ejemplo + usuario admin del panel)
-- Contraseña del admin: localdev-admin

insert into public.services (
  id,
  slug,
  name,
  summary,
  description,
  includes,
  image_url,
  image_alt,
  price,
  active,
  position
)
values
  (
    'srv-individual',
    'inhumacion-individual',
    'Inhumación en parcela individual',
    'Un lugar propio en el jardín, señalado con su nombre, al que podés volver cuando quieras.',
    '["Tu mascota descansa en una parcela propia dentro del parque. La señalamos con su nombre y queda registrada, para que siempre sepas dónde está.","La despedida la hacemos con vos. Podés venir con tu familia, quedarte el tiempo que necesites y volver a visitarla cualquier día del año."]'::jsonb,
    '["Parcela individual señalada con su nombre","Despedida con la familia en el parque","Registro de la ubicación de la parcela","Visitas libres en el horario del parque","Homenaje en nuestra web, si querés compartirlo"]'::jsonb,
    '/img/predio-jardin-1200.webp',
    'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
    420000,
    true,
    1
  ),
  (
    'srv-colectiva',
    'inhumacion-colectiva',
    'Inhumación en sector compartido',
    'Descansa en tierra junto a otras mascotas, en un sector arbolado del parque. La opción más accesible.',
    '["Tu mascota vuelve a la tierra en un sector del parque que comparte con otras mascotas, entre árboles nativos.","Es la alternativa más económica y recibe el mismo cuidado. Podés acompañarnos en la despedida y visitar el sector cuando quieras."]'::jsonb,
    '["Inhumación en el sector compartido del parque","Despedida con la familia, si querés acompañar","Visitas libres al sector en el horario del parque","Homenaje en nuestra web, si querés compartirlo"]'::jsonb,
    '/img/predio-sendero-1200.webp',
    'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
    180000,
    true,
    2
  ),
  (
    'srv-cremacion',
    'cremacion',
    'Cremación',
    'Cremación con entrega de las cenizas a la familia, o su descanso en el jardín.',
    '["Realizamos la cremación y te entregamos las cenizas para que las conserves o las lleves al lugar que elijas.","Si preferís, las cenizas pueden quedarse en el parque, en un sector pensado para eso."]'::jsonb,
    '["Cremación de tu mascota","Entrega de las cenizas en una urna sencilla","Posibilidad de dejar las cenizas en el parque","Homenaje en nuestra web, si querés compartirlo"]'::jsonb,
    '/img/campo-atardecer-1400.webp',
    'Un árbol solitario en el campo al atardecer',
    260000,
    true,
    3
  )
on conflict (id) do nothing;

insert into public.faqs (id, question, answer, sort_order, published)
values
  (
    'que-hago-ahora',
    'Mi mascota acaba de fallecer. ¿Qué hago?',
    'Escribinos por WhatsApp o llamanos. Te explicamos cómo cuidar su cuerpo mientras tanto y coordinamos el retiro o tu llegada al parque. No hace falta que tengas nada decidido antes de hablar con nosotros.',
    1,
    true
  ),
  (
    'que-mascotas',
    '¿Qué mascotas reciben?',
    'Perros y gatos, y también otras mascotas pequeñas y medianas: conejos, cobayos, hurones, aves y otras. Si tenés dudas sobre tu caso, consultanos.',
    2,
    true
  ),
  (
    'retiro',
    '¿Retiran a mi mascota en mi casa o en la veterinaria?',
    'Sí, en la Ciudad de Buenos Aires y el AMBA. El traslado se cotiza aparte según la zona y te pasamos el valor antes de confirmar.',
    3,
    true
  ),
  (
    'diferencia',
    '¿Qué diferencia hay entre parcela individual y sector compartido?',
    'En la parcela individual tu mascota tiene un lugar propio, señalado con su nombre. En el sector compartido descansa junto a otras mascotas, sin una ubicación individual, y el costo es menor. En los dos casos podés visitar el parque.',
    4,
    true
  ),
  (
    'visitas',
    '¿Puedo visitar el parque?',
    'Sí. Podés venir a conocerlo antes de decidir y visitar a tu mascota cuando quieras dentro del horario de atención. Te pedimos que nos avises antes para recibirte.',
    5,
    true
  ),
  (
    'pago',
    '¿Cómo se paga?',
    'Podés contratar y pagar desde esta web con Mercado Pago, con tarjeta de crédito, débito o dinero en cuenta. Si necesitás otra forma de pago, escribinos.',
    6,
    true
  ),
  (
    'ecologico',
    '¿Por qué es un parque ecológico?',
    'Porque la inhumación es directamente en tierra, sin materiales que no se degraden, y el predio se mantiene como un parque con árboles nativos. Más adelante vamos a sumar compostaje ecológico como una alternativa más.',
    7,
    true
  ),
  (
    'planes',
    '¿Puedo dejar pago el servicio con anticipación?',
    'Estamos preparando planes previsionales para mascotas mayores o con problemas de salud, que se van a poder pagar en cuotas. Si te interesa, dejanos tus datos en la página de planes y te avisamos cuando estén disponibles.',
    8,
    true
  )
on conflict (id) do nothing;

-- Usuario panel: admin@jardin.local / localdev-admin
insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  recovery_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
)
values (
  '00000000-0000-0000-0000-000000000000',
  'a0000000-0000-4000-8000-000000000001',
  'authenticated',
  'authenticated',
  'admin@jardin.local',
  crypt('localdev-admin', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Admin local"}',
  now(),
  now(),
  '',
  '',
  '',
  ''
)
on conflict (id) do nothing;

insert into auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  provider_id,
  last_sign_in_at,
  created_at,
  updated_at
)
values (
  'a0000000-0000-4000-8000-000000000001',
  'a0000000-0000-4000-8000-000000000001',
  '{"sub":"a0000000-0000-4000-8000-000000000001","email":"admin@jardin.local"}'::jsonb,
  'email',
  'a0000000-0000-4000-8000-000000000001',
  now(),
  now(),
  now()
)
on conflict (id) do nothing;

insert into public.staff_profiles (user_id, role, display_name)
values (
  'a0000000-0000-4000-8000-000000000001',
  'admin',
  'Admin local'
)
on conflict (user_id) do nothing;