-- ============================================================================
-- ECTN certificate status store — powers the GetCTN support agent's
-- "check_ectn_status" tool (deflects the #1 WhatsApp volume: "Any update?").
-- Query by BL number → return status/ETA. Populate from your real system later.
-- ============================================================================

create table if not exists public.ectn_certificates (
  id                 uuid primary key default gen_random_uuid(),
  bl_number          text not null,
  status             text not null default 'under_process',
    -- suggested values: received | under_process | draft_ready | validated | issued | on_hold
  destination        text,
  certificate_number text,
  eta_date           date,
  note               text,
  org_id             uuid not null default public.current_org_id(),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists idx_ectn_bl  on public.ectn_certificates (bl_number);
create index if not exists idx_ectn_org on public.ectn_certificates (org_id);

alter table public.ectn_certificates enable row level security;

-- Users can read their org's certificates. Writes happen via the service role
-- (API route / sync job), which bypasses RLS.
drop policy if exists "ectn_select" on public.ectn_certificates;
create policy "ectn_select" on public.ectn_certificates
  for select using (org_id = public.current_org_id());

-- ---------------------------------------------------------------------------
-- Demo rows (delete once you sync real data). BLs are illustrative.
-- ---------------------------------------------------------------------------
insert into public.ectn_certificates (bl_number, status, destination, certificate_number, eta_date, note, org_id) values
  ('MSKU7411612216', 'under_process', 'Angola (Luanda) — CNCA', null,            current_date + 2, 'Awaiting authority verification.', '00000000-0000-0000-0000-000000000001'),
  ('HLCUJE2401AB123', 'draft_ready',   'DR Congo (Matadi) — FERI', null,          current_date + 1, 'Draft sent for your approval.',   '00000000-0000-0000-0000-000000000001'),
  ('CMAU5567788',     'issued',        'Togo (Lomé) — ECTN', 'ECTN-TG-2026-04417', current_date - 1, 'Certificate issued and shared.',  '00000000-0000-0000-0000-000000000001')
on conflict do nothing;
