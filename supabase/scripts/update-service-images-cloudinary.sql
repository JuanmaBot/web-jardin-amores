-- Fotos stock de servicios en Cloudinary (carpeta jardin-amores/services).

update public.services
set image_url = 'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659120/jardin-amores/services/servicio-campo-atardecer.webp'
where slug = 'cremacion';

update public.services
set image_url = 'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659123/jardin-amores/services/servicio-predio-jardin.webp'
where slug = 'sepultura-parque-memorial';

update public.services
set image_url = 'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659125/jardin-amores/services/servicio-predio-sendero.webp'
where slug = 'planes-previsionales';

update public.services
set image_url = 'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659127/jardin-amores/services/servicio-manos-plantando.webp'
where slug = 'compostaje-ecologico';