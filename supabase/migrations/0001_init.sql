-- ============================================================================
-- Mystery Shopper Voice Agent — initial schema
-- Postgres + Supabase Auth + Storage. RLS ON everywhere, org-based isolation.
-- ============================================================================

-- gen_random_uuid() lives in pgcrypto (available on Supabase).
create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- profiles: one row per auth user. org_id is the tenant boundary.
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id       uuid primary key references auth.users (id) on delete cascade,
  email    text,
  role     text not null default 'admin',
  org_id   uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now()
);

-- Returns the org_id of the currently authenticated user.
-- SECURITY DEFINER so RLS policies can call it without recursing into profiles' RLS.
create or replace function public.current_org_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select org_id from public.profiles where id = auth.uid();
$$;

-- ----------------------------------------------------------------------------
-- targets: the sales numbers / brands we mystery-shop.
-- ----------------------------------------------------------------------------
create table if not exists public.targets (
  id            uuid primary key default gen_random_uuid(),
  brand         text not null,
  website       text,
  phone_e164    text not null,
  department    text,
  language      text not null check (language in ('tr','en')),
  monthly_calls int  not null default 3,
  active        bool not null default true,
  org_id        uuid not null default public.current_org_id(),
  created_at    timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- scenarios: mystery-shopper personas + rubric.
-- ----------------------------------------------------------------------------
create table if not exists public.scenarios (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  language      text not null check (language in ('tr','en')),
  persona       text,
  goal          text,
  opening_line  text,
  objections    jsonb not null default '[]'::jsonb,
  must_ask      jsonb not null default '[]'::jsonb,
  rubric        jsonb not null default '[]'::jsonb,
  active        bool not null default true,
  org_id        uuid not null default public.current_org_id(),
  created_at    timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- calls: one outbound mystery-shopper call.
-- ----------------------------------------------------------------------------
create table if not exists public.calls (
  id            uuid primary key default gen_random_uuid(),
  target_id     uuid references public.targets (id) on delete set null,
  scenario_id   uuid references public.scenarios (id) on delete set null,
  status        text not null default 'scheduled',
  scheduled_at  timestamptz,
  vapi_call_id  text unique,
  started_at    timestamptz,
  ended_at      timestamptz,
  duration_sec  int,
  recording_url text,
  transcript    text,
  cost          numeric,
  org_id        uuid not null default public.current_org_id(),
  created_at    timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- audits: LLM scoring of a call.
-- ----------------------------------------------------------------------------
create table if not exists public.audits (
  id            uuid primary key default gen_random_uuid(),
  call_id       uuid not null references public.calls (id) on delete cascade,
  overall_score int,
  scores        jsonb not null default '{}'::jsonb,
  strengths     text,
  weaknesses    text,
  summary       text,
  red_flags     jsonb not null default '[]'::jsonb,
  org_id        uuid not null default public.current_org_id(),
  created_at    timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Indexes
-- ----------------------------------------------------------------------------
create index if not exists idx_targets_org    on public.targets (org_id);
create index if not exists idx_scenarios_org  on public.scenarios (org_id);
create index if not exists idx_calls_org      on public.calls (org_id);
create index if not exists idx_calls_target   on public.calls (target_id);
create index if not exists idx_calls_status   on public.calls (status);
create index if not exists idx_calls_vapi     on public.calls (vapi_call_id);
create index if not exists idx_audits_org     on public.audits (org_id);
create index if not exists idx_audits_call    on public.audits (call_id);

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.profiles  enable row level security;
alter table public.targets   enable row level security;
alter table public.scenarios enable row level security;
alter table public.calls     enable row level security;
alter table public.audits    enable row level security;

-- profiles: users see & edit only their own row.
create policy "profiles_self_select" on public.profiles
  for select using (id = auth.uid());
create policy "profiles_self_update" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- targets: full CRUD within your org.
create policy "targets_select" on public.targets
  for select using (org_id = public.current_org_id());
create policy "targets_insert" on public.targets
  for insert with check (org_id = public.current_org_id());
create policy "targets_update" on public.targets
  for update using (org_id = public.current_org_id())
  with check (org_id = public.current_org_id());
create policy "targets_delete" on public.targets
  for delete using (org_id = public.current_org_id());

-- scenarios: full CRUD within your org.
create policy "scenarios_select" on public.scenarios
  for select using (org_id = public.current_org_id());
create policy "scenarios_insert" on public.scenarios
  for insert with check (org_id = public.current_org_id());
create policy "scenarios_update" on public.scenarios
  for update using (org_id = public.current_org_id())
  with check (org_id = public.current_org_id());
create policy "scenarios_delete" on public.scenarios
  for delete using (org_id = public.current_org_id());

-- calls & audits: read-only for users; writes happen via the service role
-- (webhook / audit / cron), which bypasses RLS.
create policy "calls_select" on public.calls
  for select using (org_id = public.current_org_id());
create policy "audits_select" on public.audits
  for select using (org_id = public.current_org_id());

-- ============================================================================
-- Auto-provision a profile (with a fresh org) on signup.
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, org_id, role)
  values (new.id, new.email, gen_random_uuid(), 'admin')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- Storage: private "recordings" bucket. Objects live at <org_id>/<call_id>.mp3
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('recordings', 'recordings', false)
on conflict (id) do nothing;

-- Authenticated users may read recordings whose first path segment is their org.
create policy "recordings_org_read" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'recordings'
    and (storage.foldername(name))[1] = public.current_org_id()::text
  );
-- (Uploads are performed by the service role in the webhook, which bypasses RLS.)
