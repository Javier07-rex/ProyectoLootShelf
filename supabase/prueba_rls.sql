-- Comprueba que un usuario no ve las filas de otro. No deja nada guardado.
-- Antes: crea un usuario en Authentication > Users.
begin;

insert into public.plataformas (user_id, nombre)
select id, 'Prueba RLS' from auth.users order by created_at limit 1;

-- Entramos como ese usuario (A)
select set_config('request.jwt.claims',
  (select json_build_object('sub', id)::text
   from auth.users order by created_at limit 1), true);
set local role authenticated;
select set_config('prueba.ve_a',
  (select count(*) from public.plataformas)::text, true);

-- Entramos como otro usuario cualquiera (B)
select set_config('request.jwt.claims',
  json_build_object('sub', gen_random_uuid())::text, true);

select current_setting('prueba.ve_a') as ve_a, count(*) as ve_b
from public.plataformas;

rollback;
