-- ============================================================================
-- Multi-provider agents: link a catalog product to an ElevenLabs Convai agent
-- (in addition to / instead of a Vapi assistant), so both can be managed from
-- the in-app product editor.
-- ============================================================================

alter table public.agents
  add column if not exists elevenlabs_agent_id text,
  add column if not exists platform text not null default 'vapi'
    check (platform in ('vapi', 'elevenlabs', 'tool', 'n8n'));
