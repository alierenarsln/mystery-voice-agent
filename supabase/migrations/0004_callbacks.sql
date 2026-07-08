-- ============================================================================
-- Web callback (Geri-Arama) requests — captured by the embeddable widget.
-- The widget POSTs to /api/callback (public); the row is stored via the admin
-- client (service role), so no anon INSERT policy is needed. Org members read
-- and manage their own rows under RLS. When telephony (Verimor) lands, a worker
-- picks up 'pending' rows and places the outbound call.
-- ============================================================================

create table if not exists public.callback_requests (
  id          uuid primary key default gen_random_uuid(),
  org_id      uuid not null,
  name        text,
  phone       text not null,
  note        text,
  source      text,                                   -- embed page / site url
  agent_key   text default 'callback-widget',
  status      text not null default 'pending'
                check (status in ('pending','called','done','spam')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_callbacks_org on public.callback_requests (org_id, created_at desc);

drop trigger if exists trg_callbacks_touch on public.callback_requests;
create trigger trg_callbacks_touch before update on public.callback_requests
  for each row execute function public.touch_updated_at();

alter table public.callback_requests enable row level security;

drop policy if exists "callbacks_select" on public.callback_requests;
create policy "callbacks_select" on public.callback_requests
  for select using (org_id = public.current_org_id());

drop policy if exists "callbacks_update" on public.callback_requests;
create policy "callbacks_update" on public.callback_requests
  for update using (org_id = public.current_org_id());

drop policy if exists "callbacks_delete" on public.callback_requests;
create policy "callbacks_delete" on public.callback_requests
  for delete using (org_id = public.current_org_id());
