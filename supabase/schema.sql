-- Idempotent schema for Supabase SQL Editor

create table if not exists public.user_study_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_study_state enable row level security;

drop policy if exists "user_study_state_select_own" on public.user_study_state;
create policy "user_study_state_select_own"
  on public.user_study_state
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_study_state_insert_own" on public.user_study_state;
create policy "user_study_state_insert_own"
  on public.user_study_state
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "user_study_state_update_own" on public.user_study_state;
create policy "user_study_state_update_own"
  on public.user_study_state
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);