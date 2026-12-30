-- Déjà appliqué sur le projet Supabase « mon-coach ».
create table public.suivi (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null check (length(id) between 1 and 80),
  data jsonb not null,
  maj timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.suivi enable row level security;
revoke all on public.suivi from anon;
grant select, insert, update, delete on public.suivi to authenticated;
create policy "chacun lit son suivi" on public.suivi for select to authenticated using ((select auth.uid()) = user_id);
create policy "chacun ajoute son suivi" on public.suivi for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "chacun modifie son suivi" on public.suivi for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "chacun supprime son suivi" on public.suivi for delete to authenticated using ((select auth.uid()) = user_id);
