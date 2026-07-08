-- ============================================================================
-- Voice Agent product catalog — the transcript-learned agents, editable in-app.
-- Org-scoped, RLS ON. No seed here (migrations run without an auth user, so
-- current_org_id() is null); the app seeds the starter catalog per-org via the
-- "Load starter catalog" button on /app/agents.
-- ============================================================================

create table if not exists public.agents (
  id                 uuid primary key default gen_random_uuid(),
  key                text not null,                       -- stable slug, unique per org
  name               text not null,
  description        text,
  category           text not null default 'internal'
                       check (category in ('internal','sellable')),
  status             text not null default 'draft'
                       check (status in ('live','draft','planned')),
  direction          text not null default 'inbound'
                       check (direction in ('inbound','outbound')),
  language           text not null default 'both'
                       check (language in ('tr','en','both')),
  vapi_assistant_id  text,                                -- links to a Vapi assistant (null = not built yet)
  phone_number_id    text,                                -- Vapi phone number id assigned to this agent
  first_message      text,
  system_prompt      text,
  knowledge_base     text,
  active             bool not null default true,
  org_id             uuid not null default public.current_org_id(),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create unique index if not exists idx_agents_org_key on public.agents (org_id, key);
create index if not exists idx_agents_org on public.agents (org_id);

-- keep updated_at fresh
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_agents_touch on public.agents;
create trigger trg_agents_touch before update on public.agents
  for each row execute function public.touch_updated_at();

alter table public.agents enable row level security;

drop policy if exists "agents_select" on public.agents;
create policy "agents_select" on public.agents
  for select using (org_id = public.current_org_id());

drop policy if exists "agents_insert" on public.agents;
create policy "agents_insert" on public.agents
  for insert with check (org_id = public.current_org_id());

drop policy if exists "agents_update" on public.agents;
create policy "agents_update" on public.agents
  for update using (org_id = public.current_org_id());

drop policy if exists "agents_delete" on public.agents;
create policy "agents_delete" on public.agents
  for delete using (org_id = public.current_org_id());
