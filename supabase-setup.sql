-- Cookie Clicker: tabla de guardados en la nube
-- Ejecuta este archivo una sola vez en Supabase > SQL Editor > New query.

create table if not exists public.cookie_clicker_saves (
  user_id uuid primary key references auth.users (id) on delete cascade,
  save_data text not null,
  save_time bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.cookie_clicker_saves enable row level security;

drop policy if exists "Users can read their own Cookie Clicker save" on public.cookie_clicker_saves;
create policy "Users can read their own Cookie Clicker save"
  on public.cookie_clicker_saves
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own Cookie Clicker save" on public.cookie_clicker_saves;
create policy "Users can insert their own Cookie Clicker save"
  on public.cookie_clicker_saves
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own Cookie Clicker save" on public.cookie_clicker_saves;
create policy "Users can update their own Cookie Clicker save"
  on public.cookie_clicker_saves
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update on public.cookie_clicker_saves to authenticated;