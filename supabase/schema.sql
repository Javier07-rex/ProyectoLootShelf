-- LootShelf: base de datos. Ejecutar UNA sola vez en el SQL Editor.

-- ===== 1. TABLAS =====
create table public.plataformas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nombre text not null check (trim(nombre) <> ''),
  unique (id, user_id)
);

create table public.juegos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plataforma_id uuid not null,
  titulo text not null check (trim(titulo) <> ''),
  estado text not null default 'pendiente'
    check (estado in ('pendiente', 'jugando', 'completado')),
  caratula_path text, -- ruta de la foto en Storage (puede estar vacía)
  creado_en timestamptz not null default now(),
  unique (id, user_id),
  -- la plataforma tiene que ser del MISMO usuario
  foreign key (plataforma_id, user_id) references public.plataformas (id, user_id)
);

create table public.partidas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  juego_id uuid not null,
  fecha date not null default current_date,
  minutos integer not null check (minutos > 0),
  notas text,
  foreign key (juego_id, user_id) references public.juegos (id, user_id) on delete cascade
);

create table public.prestamos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  juego_id uuid not null,
  persona text not null check (trim(persona) <> ''),
  fecha_prestamo date not null default current_date,
  fecha_devolucion date, -- vacía = sigue prestado
  check (fecha_devolucion >= fecha_prestamo),
  foreign key (juego_id, user_id) references public.juegos (id, user_id) on delete cascade
);

-- Un juego no puede estar prestado dos veces a la vez
create unique index un_prestamo_activo
  on public.prestamos (juego_id) where fecha_devolucion is null;

-- ===== 2. PERMISOS: los usuarios con sesión pueden usar las tablas =====
grant select, insert, update, delete
  on public.plataformas, public.juegos, public.partidas, public.prestamos
  to authenticated;

-- ===== 3. RLS: cada usuario solo ve y toca SUS filas =====
alter table public.plataformas enable row level security;
create policy "solo mis plataformas" on public.plataformas for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

alter table public.juegos enable row level security;
create policy "solo mis juegos" on public.juegos for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

alter table public.partidas enable row level security;
create policy "solo mis partidas" on public.partidas for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

alter table public.prestamos enable row level security;
create policy "solo mis prestamos" on public.prestamos for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- ===== 4. STORAGE: carátulas en caratulas/<id de usuario>/foto.jpg =====
insert into storage.buckets (id, name, public)
values ('caratulas', 'caratulas', false); -- false = privado

create policy "solo mis caratulas" on storage.objects for all to authenticated
  using (bucket_id = 'caratulas'
    and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'caratulas'
    and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ===== 5. TIEMPO REAL (lo usaremos en la fase 6) =====
alter publication supabase_realtime add table public.prestamos;
