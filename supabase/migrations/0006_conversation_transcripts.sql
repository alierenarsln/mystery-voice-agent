-- ============================================================================
-- Extracted conversation transcripts (ElevenLabs / Vapi post-call).
-- The n8n "ElevenLabs Transkript Çıkarma" workflow parses the post-call payload
-- into a structured transcript + analysis and stores it here (via service role).
-- ============================================================================

create table if not exists public.conversation_transcripts (
  id              uuid primary key default gen_random_uuid(),
  source          text not null default 'elevenlabs',   -- elevenlabs | vapi
  conversation_id text,
  duration_sec    int,
  overall_score   int,
  csat            int,
  summary         text,
  red_flags       jsonb not null default '[]'::jsonb,
  topics          jsonb not null default '[]'::jsonb,
  transcript      text,
  org_id          uuid not null default '00000000-0000-0000-0000-000000000001',
  created_at      timestamptz not null default now()
);

create index if not exists idx_convtr_created on public.conversation_transcripts (created_at desc);
create index if not exists idx_convtr_conv on public.conversation_transcripts (conversation_id);

alter table public.conversation_transcripts enable row level security;

drop policy if exists "convtr_select" on public.conversation_transcripts;
create policy "convtr_select" on public.conversation_transcripts
  for select using (org_id = public.current_org_id());

drop policy if exists "convtr_update" on public.conversation_transcripts;
create policy "convtr_update" on public.conversation_transcripts
  for update using (org_id = public.current_org_id());

drop policy if exists "convtr_delete" on public.conversation_transcripts;
create policy "convtr_delete" on public.conversation_transcripts
  for delete using (org_id = public.current_org_id());
