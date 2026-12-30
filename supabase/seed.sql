-- Datos de desarrollo local (catálogo real + usuario admin del panel)
-- Contraseña del admin: localdev-admin
-- El catálogo también se carga en 20251223040000_service_catalog.sql

insert into public.services (
  id, slug, name, summary, description, includes,
  image_url, image_alt, price, active, position,
  kind, purchasable, coming_soon, catalog
)
values
  (
    'srv-cremacion',
    'cremacion',
    'Cremación de mascotas',
    'Cremación colectiva, sin devolución de cenizas, o individual, con devolución de cenizas, certificado y urna. El valor depende del peso.',
    '["Ofrecemos dos modalidades. En la cremación colectiva no hay devolución de cenizas. En la cremación individual se entregan las cenizas, un certificado y una urna.","El precio se cotiza según el peso de la mascota: hasta 24 kilos o hasta 50 kilos. En el cotizador elegís el peso y la modalidad para ver el valor. El traslado se cotiza aparte, según la zona.","Si tenés un plan previsional, la cobertura de cremación es sin devolución de cenizas y hasta 20 kilos. El detalle está en la página de planes previsionales."]'::jsonb,
    '["Cremación colectiva sin devolución de cenizas","Cremación individual con devolución de cenizas, certificado y urna","Cotización según peso: hasta 24 kg o hasta 50 kg","Traslado cotizado aparte, según la zona"]'::jsonb,
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659120/jardin-amores/services/servicio-campo-atardecer.webp',
    'Un árbol solitario en el campo al atardecer',
    190000,
    true,
    1,
    'cremation',
    true,
    false,
    '{"kind":"cremation","weightBands":[{"id":"hasta-24","label":"Hasta 24 kg","maxKg":24},{"id":"hasta-50","label":"Hasta 50 kg","maxKg":50}],"modalities":[{"id":"colectiva","name":"Cremación colectiva","characteristics":"Sin devolución de cenizas","includes":["Sin devolución de cenizas","Precio según el peso: hasta 24 kg o hasta 50 kg"],"prices":{"hasta-24":190000,"hasta-50":230000}},{"id":"individual","name":"Cremación individual","characteristics":"Con devolución de cenizas, certificado y urna","includes":["Devolución de las cenizas","Certificado","Urna","Precio según el peso: hasta 24 kg o hasta 50 kg"],"prices":{"hasta-24":210000,"hasta-50":250000}}]}'::jsonb
  ),
  (
    'srv-sepultura',
    'sepultura-parque-memorial',
    'Sepultura y parque memorial',
    'Parcela individual premium, estándar o económica, o parcela compartida. El valor depende del tamaño y el peso.',
    '["La sepultura se realiza en el parque memorial. El valor depende del tamaño y el peso de la mascota, y del plan elegido: premium, estándar, económica o compartida.","Para mascotas de hasta 3 kilos hay una tabla propia, equivalente al servicio compartido y al económico de mascotas de mayor peso."]'::jsonb,
    '["Plan A. Sepultura compartida","Plan B. Sepultura individual económica","Plan C. Sepultura individual estándar","Plan D. Sepultura individual premium","Tarifas para pequeñas mascotas de hasta 3 kilos"]'::jsonb,
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659123/jardin-amores/services/servicio-predio-jardin.webp',
    'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
    65000,
    true,
    2,
    'burial',
    true,
    false,
    '{"kind":"burial","sizes":[{"id":"mini","name":"Mini","weightLabel":"3 a 9 kilos","minKg":3,"maxKg":9,"premium":220000,"standard":200000,"economic":180000,"shared":100000},{"id":"pequeno","name":"Pequeño","weightLabel":"10 a 19 kilos","minKg":10,"maxKg":19,"premium":300000,"standard":280000,"economic":230000,"shared":140000},{"id":"mediano","name":"Mediano","weightLabel":"20 a 29 kilos","minKg":20,"maxKg":29,"premium":380000,"standard":350000,"economic":280000,"shared":165000},{"id":"grande","name":"Grande","weightLabel":"30 a 50 kilos","minKg":30,"maxKg":50,"premium":460000,"standard":400000,"economic":350000,"shared":180000}],"plans":[{"id":"A","name":"Plan A. Sepultura compartida","includes":["Espacio de descanso colectivo (hasta 5 mascotas)","Servicio de traslado de cuerpo","Registro de la ubicación GPS de los restos de la mascota","Posibilidad de visita por espacio de 1 año","Placa colectiva","Sepultura en bolsa ecológica biodegradable"]},{"id":"B","name":"Plan B. Sepultura individual económica","includes":["Espacio de descanso individual","Servicio de traslado del cuerpo","Registro de la ubicación GPS de los restos de la mascota","Identificación personalizada con placa individual","Posibilidad de visitar el lugar por espacio de 1 ½ año","Sepultura en ataúd ecológico para menores de 10 kilos; más de 10 kilos en bolsa ecológica biodegradable","Mantenimiento anual incluido"]},{"id":"C","name":"Plan C. Sepultura individual estándar","includes":["Parcela individual","Servicio de traslado del cuerpo","Registro de la ubicación GPS de los restos de la mascota","Identificación con placa y nombre personalizada","Posibilidad de visitar el lugar por espacio de 2 años","Recuerdo conmemorativo","Sepultura en ataúd ecológico para menores de 15 kilos; más de 15 kilos en bolsa biodegradable","Guía de duelo","Mantenimiento anual incluido"]},{"id":"D","name":"Plan D. Sepultura individual premium","includes":["Parcela individual exclusiva de mayor tamaño y mejor ubicación, con posibilidad de elegir","Traslado del cuerpo","Registro GPS de la ubicación de la parcela","Filmación y envío de video de la sepultura, opcional","Sepultura en ataúd ecológico para menores de 19 kilos; más de 19 kilos en bolsa ecológica biodegradable","Guía de duelo","Posibilidad de visitar el lugar por espacio de 2 ½ años","Placa de identificación con foto","Ornamentación diferencial (árbol, arbusto, flores de temporada)","Entrega de detalle recordatorio","Celebración de aniversario","Mantenimiento anual incluido"]}],"smallPets":{"note":"Pequeñas mascotas (hasta 3 kilos). Igual que el servicio compartido y económico de mascotas de mayor peso.","individual":{"hasta-1":80000,"hasta-2":95000,"hasta-3":115000},"colectiva":{"hasta-1":65000,"hasta-2":80000,"hasta-3":95000}}}'::jsonb
  ),
  (
    'srv-planes',
    'planes-previsionales',
    'Planes previsionales',
    'Plan Individual a $50.000 por año y Plan Familiar a $300.000 en un solo pago. Sólo aplican para CABA.',
    '["El Plan Individual se paga una vez al año y cubre la sepultura del plan económico o la cremación sin devolución de cenizas, hasta 20 kilos, sin límite de edad.","El Plan Familiar, para más de dos mascotas, se paga en un solo pago y cubre la sepultura del plan premium o la cremación sin devolución de cenizas, hasta 20 kilos, por un año y medio. Los planes sólo aplican para CABA."]'::jsonb,
    '["Plan Individual: $50.000 anuales","Plan Familiar: $300.000 en un solo pago","Sólo aplican para CABA"]'::jsonb,
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659125/jardin-amores/services/servicio-predio-sendero.webp',
    'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
    50000,
    true,
    3,
    'plans',
    false,
    false,
    '{"kind":"plans","area":"CABA","individual":{"name":"Plan Individual","price":50000,"billing":"Pago anual único","coverage":["Cobertura sin límite de edad","Sepultura del plan económico, o cremación sin devolución de cenizas, hasta 20 kilos"]},"family":{"name":"Plan Familiar","price":300000,"billing":"Un solo pago","coverage":["Más de dos mascotas","Sepultura del plan premium, o cremación sin devolución de cenizas, hasta 20 kilos, por un año y medio","Si fallece una mascota de menos de 10 kilos, se cubre adicional otra mascota con el plan previsional anterior, sin límite de edad y por un año, sin carencia"]},"terms":["La mascota afiliada debe estar viva. No hay exclusión por salud, peso ni edad.","El contrato se formaliza en 72 horas hábiles. Después se pueden solicitar los servicios.","Los planes se comercializan mediante un solo pago anual.","La carencia rige solo el primer año: si el fallecimiento ocurre en el primer semestre, se abona un extra equivalente a dos veces el valor anual; si ocurre en el segundo semestre, un extra equivalente a una vez el valor anual. Ambos se suman al pago inicial del plan.","Se puede renovar y pagar cada año para mantener la continuidad y superar las carencias del primer año.","Desde la renovación del segundo año de afiliación, si el contrato está vigente, no hay carencias: el servicio se cumple al 100 % sin pagos adicionales.","El pago puede ser electrónico o en efectivo en las oficinas.","El plan no es transferible. El contrato va a nombre del propietario y de la mascota.","Los planes sólo aplican para CABA.","El servicio funerario está garantizado y respaldado por el contrato."]}'::jsonb
  ),
  (
    'srv-compostaje',
    'compostaje-ecologico',
    'Compostaje ecológico',
    'Próximamente, por permisos legales. Compostaje individual, con entrega de una planta conmemorativa y una matera personalizada.',
    '["El compostaje ecológico estará disponible cuando contemos con los permisos legales. Debe realizarse mediante instalaciones y operadores habilitados.","Incluye el retiro de la mascota, un proceso de compostaje individual, la transformación mediante un proceso natural, la entrega de una planta conmemorativa y una matera personalizada con el nombre de la mascota."]'::jsonb,
    '["Retiro de la mascota","Proceso de compostaje individual","Transformación mediante un proceso natural","Entrega de una planta conmemorativa","Matera personalizada con el nombre de la mascota"]'::jsonb,
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659127/jardin-amores/services/servicio-manos-plantando.webp',
    'Dos manos plantan un árbol joven en la tierra, entre flores silvestres',
    0,
    true,
    4,
    'composting',
    false,
    true,
    '{"kind":"composting","reason":"Próximamente, por permisos legales.","includes":["Retiro de la mascota","Proceso de compostaje individual","Transformación mediante un proceso natural","Entrega de una planta conmemorativa","Matera personalizada con el nombre de la mascota"],"requirement":"Debe realizarse mediante instalaciones y operadores habilitados."}'::jsonb
  )
on conflict (id) do update set
  slug = excluded.slug,
  name = excluded.name,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  price = excluded.price,
  active = excluded.active,
  position = excluded.position,
  kind = excluded.kind,
  purchasable = excluded.purchasable,
  coming_soon = excluded.coming_soon,
  catalog = excluded.catalog;

update public.services
set active = false
where id in ('srv-individual', 'srv-colectiva');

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
    'En la sepultura individual la mascota tiene un espacio de descanso propio, con identificación. En la sepultura compartida descansa en un espacio colectivo de hasta 5 mascotas, con placa colectiva. El valor depende del plan y del peso.',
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
    'Sí. El Plan Individual cuesta $50.000 por año y cubre sepultura del plan económico o cremación sin devolución de cenizas hasta 20 kilos, sin límite de edad. El Plan Familiar cuesta $300.000 en un solo pago. Los planes se pagan en un solo pago anual y sólo aplican para CABA. El detalle está en la página de planes previsionales.',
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