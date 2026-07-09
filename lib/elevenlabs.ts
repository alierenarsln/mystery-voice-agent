// ElevenLabs Convai client — SERVER ONLY. Never import into a client component.
const BASE = "https://api.elevenlabs.io";

function headers() {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is not set");
  return { "xi-api-key": key, "Content-Type": "application/json" };
}

export interface ElevenAgentView {
  name: string | null;
  system_prompt: string;
  first_message: string;
  language: string | null;
  voice_id: string | null;
  llm: string | null;
}

/** Read an ElevenLabs Convai agent's editable config. */
export async function getElevenAgent(agentId: string): Promise<ElevenAgentView> {
  const res = await fetch(`${BASE}/v1/convai/agents/${agentId}`, { headers: headers() });
  if (!res.ok) throw new Error(`ElevenLabs getAgent failed (${res.status})`);
  const j = (await res.json()) as Record<string, unknown>;
  const cc = (j.conversation_config ?? {}) as Record<string, unknown>;
  const ag = (cc.agent ?? {}) as Record<string, unknown>;
  const prompt = (ag.prompt ?? {}) as Record<string, unknown>;
  const tts = (cc.tts ?? {}) as Record<string, unknown>;
  return {
    name: (j.name as string) ?? null,
    system_prompt: (prompt.prompt as string) ?? "",
    first_message: (ag.first_message as string) ?? "",
    language: (ag.language as string) ?? null,
    voice_id: (tts.voice_id as string) ?? null,
    llm: (prompt.llm as string) ?? null,
  };
}

/**
 * Push the edited prompt + first message to an ElevenLabs Convai agent.
 * Language/voice are left untouched (they have model-compat constraints).
 */
export async function updateElevenAgent(
  agentId: string,
  patch: { system_prompt?: string | null; first_message?: string | null }
): Promise<void> {
  const agent: Record<string, unknown> = {};
  if (patch.system_prompt != null) agent.prompt = { prompt: patch.system_prompt };
  if (patch.first_message != null) agent.first_message = patch.first_message;
  if (Object.keys(agent).length === 0) return;

  const res = await fetch(`${BASE}/v1/convai/agents/${agentId}`, {
    method: "PATCH",
    headers: headers(),
    body: JSON.stringify({ conversation_config: { agent } }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`ElevenLabs updateAgent failed (${res.status}): ${detail.slice(0, 300)}`);
  }
}
