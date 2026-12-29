-- El resumen de sepultura no debe sugerir que el servicio llega solo hasta 3 kilos.
update public.services
set
  summary = 'Parcela individual premium, estándar o económica, o parcela compartida. El valor depende del tamaño y el peso.',
  updated_at = now()
where id = 'srv-sepultura';
