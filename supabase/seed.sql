-- Datos de desarrollo local (servicios de ejemplo + usuario admin del panel)
-- Contraseña del admin: localdev-admin

insert into public.services (
  id,
  slug,
  name,
  summary,
  description,
  includes,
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
    260000,
    true,
    3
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