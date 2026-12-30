-- Reemplaza todos los homenajes por tres demos ficticios (fotos en Cloudinary / Unsplash).
-- Uso: npm run supabase:tributes:reset   (o supabase db query --remote -f este archivo)

delete from public.tribute_photos;
delete from public.tributes;

insert into public.tributes (
  id,
  slug,
  pet_name,
  species,
  year_from,
  year_to,
  epitaph,
  story,
  family,
  published,
  featured,
  created_at,
  updated_at
)
values
  (
    'a1000000-0000-4000-8000-000000000101',
    'nina',
    'Nina',
    'Perra',
    2011,
    2025,
    'Catorce inviernos de cola que no paraba de moverse.',
    '["Nina llegó de un refugio en Quilmes con las orejas caídas y una paciencia enorme. Se adaptó al depto, al ascensor y a los nietos que la abrazaban sin avisar.","Cada vuelta de la cuadra era un ritual: olía cada palmera de la vereda como si fuera la primera vez. En casa esperaba el mate de la tarde junto al sillón.","La despedimos con su correa favorita y con el agradecimiento silencioso de una familia que nunca estuvo sola."]'::jsonb,
    'Silvia y Pablo',
    true,
    true,
    '2026-12-18T14:00:00+00',
    now()
  ),
  (
    'a1000000-0000-4000-8000-000000000102',
    'michi',
    'Michi',
    'Gato',
    2015,
    2026,
    'El rey del escritorio y de las cajas de zapatos.',
    '["Michi apareció en el patio un día de lluvia. Era chiquito, hambriento y muy decidido a quedarse.","Pasó los años supervisando el teletrabajo, durmiendo sobre el teclado y maullando bajito cuando llegábamos.","Gracias por cada mañana compartida, gordito."]'::jsonb,
    'Valeria y Tomás',
    true,
    true,
    '2026-12-12T11:30:00+00',
    now()
  ),
  (
    'a1000000-0000-4000-8000-000000000103',
    'rocky',
    'Rocky',
    'Perra',
    2009,
    2026,
    'Diecisiete años de lealtad sin condiciones.',
    '["Rocky creció con los hijos de la familia Ibarra. Los acompañó en mudanzas, en exámenes y en los domingos de asado.","Era mediana, fuerte y mansísima con los más chicos. Le encantaba el agua aunque nunca entendió bien la pileta.","Vuelve al jardín que tanto visitó en las tardes de su vida."]'::jsonb,
    'Familia Ibarra',
    true,
    false,
    '2026-12-05T16:45:00+00',
    now()
  );

insert into public.tribute_photos (tribute_id, storage_path, alt, position)
values
  (
    'a1000000-0000-4000-8000-000000000101',
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798582189/jardin-amores/tributes/demo-homenaje-nina.webp',
    'Nina, una perra marrón clara de mirada tranquila, sentada al sol en el pasto',
    0
  ),
  (
    'a1000000-0000-4000-8000-000000000102',
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798582188/jardin-amores/tributes/demo-homenaje-michi.webp',
    'Michi, un gato atigrado naranja y blanco, mirando a cámara desde una mesa',
    0
  ),
  (
    'a1000000-0000-4000-8000-000000000103',
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798582194/jardin-amores/tributes/demo-homenaje-rocky.webp',
    'Rocky, una perra de pelo corto color canela, parada en un sendero entre árboles',
    0
  );