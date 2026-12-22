-- Imagen opcional por servicio (URL de Cloudinary o ruta estática en /img).

alter table public.services
add column if not exists image_url text not null default '',
add column if not exists image_alt text not null default '';

update public.services
set
  image_url = '/img/predio-jardin-1200.webp',
  image_alt = 'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río'
where slug = 'inhumacion-individual';

update public.services
set
  image_url = '/img/predio-sendero-1200.webp',
  image_alt = 'Un sendero de pasto bajo los árboles, con un banco de madera a un costado'
where slug = 'inhumacion-colectiva';

update public.services
set
  image_url = '/img/campo-atardecer-1400.webp',
  image_alt = 'Un árbol solitario en el campo al atardecer'
where slug = 'cremacion';