-- ============================================================================
-- Demo requests captured by the "Demo İste" form on the marketing landing.
-- These are Mystery Voice's OWN inbound leads (a visitor wants a product demo),
-- not per-customer data — so they live under the platform org and are inserted
-- via the admin client (the public /api/demo endpoint). Org members read/manage.
-- ============================================================================

create table if not exists public.demo_requests (
  id          uuid primary key default gen_random_uuid(),
  name        text,
  email       text not null,
  company     text,
  phone       text,
  message     text,
  source      text,
  status      text not null default 'new'
                check (status in ('new','contacted','done','spam')),
  org_id      uuid not null default '00000000-0000-0000-0000-000000000001',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_demo_created on public.demo_requests (created_at desc);

drop trigger if exists trg_demo_touch on public.demo_requests;
create trigger trg_demo_touch before update on public.demo_requests
  for each row execute function public.touch_updated_at();

alter table public.demo_requests enable row level security;

drop policy if exists "demo_select" on public.demo_requests;
create policy "demo_select" on public.demo_requests
  for select using (org_id = public.current_org_id());

drop policy if exists "demo_update" on public.demo_requests;
create policy "demo_update" on public.demo_requests
  for update using (org_id = public.current_org_id());

drop policy if exists "demo_delete" on public.demo_requests;
create policy "demo_delete" on public.demo_requests
  for delete using (org_id = public.current_org_id());
