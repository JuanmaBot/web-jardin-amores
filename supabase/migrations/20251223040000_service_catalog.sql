-- Catálogo real: cremación, sepultura, planes previsionales y compostaje.
-- Los servicios demo de inhumación quedan inactivos para no romper órdenes existentes.

alter table public.services
  add column if not exists kind text not null default 'simple',
  add column if not exists purchasable boolean not null default true,
  add column if not exists coming_soon boolean not null default false,
  add column if not exists catalog jsonb not null default '{"kind":"simple"}'::jsonb;

alter table public.services
  drop constraint if exists services_kind_check;

alter table public.services
  add constraint services_kind_check
  check (kind in ('cremation', 'burial', 'plans', 'composting', 'simple'));

alter table public.orders
  add column if not exists selection jsonb;

update public.services
set
  active = false,
  updated_at = now()
where id in ('srv-individual', 'srv-colectiva');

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
    '["Ofrecemos dos modalidades. En la cremación colectiva no hay devolución de cenizas. En la cremación individual se entregan las cenizas, un certificado y una urna.","El precio se cotiza según el peso: hasta 24 kilos o hasta 50 kilos. Elegí el peso y la modalidad para ver el valor."]'::jsonb,
    '["Cremación colectiva sin devolución de cenizas","Cremación individual con devolución de cenizas, certificado y urna","Cotización según peso: hasta 24 kg o hasta 50 kg"]'::jsonb,
    '/img/campo-atardecer-1400.webp',
    'Un árbol solitario en el campo al atardecer',
    190000,
    true,
    1,
    'cremation',
    true,
    false,
    '{"kind":"cremation","weightBands":[{"id":"hasta-24","label":"Hasta 24 kg","maxKg":24},{"id":"hasta-50","label":"Hasta 50 kg","maxKg":50}],"modalities":[{"id":"colectiva","name":"Cremación colectiva","characteristics":"Sin devolución de cenizas","prices":{"hasta-24":190000,"hasta-50":230000}},{"id":"individual","name":"Cremación individual","characteristics":"Con devolución de cenizas, certificado y urna","prices":{"hasta-24":210000,"hasta-50":250000}}]}'::jsonb
  ),
  (
    'srv-sepultura',
    'sepultura-parque-memorial',
    'Sepultura y parque memorial',
    'Parcela individual premium, estándar o económica, o parcela compartida. El valor depende del tamaño y el peso. Hay tarifas para mascotas de hasta 3 kilos.',
    '["La sepultura se realiza en el parque memorial. El valor depende del tamaño y el peso de la mascota, y del plan elegido: premium, estándar, económica o compartida.","Para mascotas de hasta 3 kilos hay una tabla propia, equivalente al servicio compartido y al económico de mascotas de mayor peso."]'::jsonb,
    '["Plan A. Sepultura compartida","Plan B. Sepultura individual económica","Plan C. Sepultura individual estándar","Plan D. Sepultura individual premium","Tarifas para pequeñas mascotas de hasta 3 kilos"]'::jsonb,
    '/img/predio-jardin-1200.webp',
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
    '/img/predio-sendero-1200.webp',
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
    '/img/manos-plantando-1000.webp',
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
  image_url = case
    when public.services.image_url like 'http%' then public.services.image_url
    else excluded.image_url
  end,
  image_alt = case
    when public.services.image_url like 'http%' then public.services.image_alt
    else excluded.image_alt
  end,
  price = excluded.price,
  active = excluded.active,
  position = excluded.position,
  kind = excluded.kind,
  purchasable = excluded.purchasable,
  coming_soon = excluded.coming_soon,
  catalog = excluded.catalog,
  updated_at = now();

update public.faqs
set
  answer = 'En la sepultura individual la mascota tiene un espacio de descanso propio, con identificación. En la sepultura compartida descansa en un espacio colectivo de hasta 5 mascotas, con placa colectiva. El valor depende del plan y del peso.',
  updated_at = now()
where id = 'diferencia';

update public.faqs
set
  answer = 'Sí. El Plan Individual cuesta $50.000 por año y cubre sepultura del plan económico o cremación sin devolución de cenizas hasta 20 kilos, sin límite de edad. El Plan Familiar cuesta $300.000 en un solo pago. Los planes se pagan en un solo pago anual y sólo aplican para CABA. El detalle está en la página de planes previsionales.',
  updated_at = now()
where id = 'planes';
