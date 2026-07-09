import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getElevenAgent, updateElevenAgent } from "@/lib/elevenlabs";

export const runtime = "nodejs";

// Agent ↔ ElevenLabs bridge. Browser never holds ELEVENLABS_API_KEY; it calls
// here and we resolve the product's elevenlabs_agent_id under the caller's RLS.
//   GET  → pull the live system prompt + first message from ElevenLabs
//   POST → push the stored prompt + first message to ElevenLabs

async function loadAgent(id: string) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "unauthorized" as const, status: 401 };

  const { data, error } = await supabase
    .from("agents")
    .select("id, elevenlabs_agent_id, system_prompt, first_message")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return { error: "not_found" as const, status: 404 };
  if (!data.elevenlabs_agent_id)
    return { error: "no_elevenlabs_agent" as const, status: 400 };
  return { agent: data };
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const res = await loadAgent(params.id);
  if ("error" in res) return NextResponse.json({ error: res.error }, { status: res.status });
  try {
    const a = await getElevenAgent(res.agent.elevenlabs_agent_id!);
    return NextResponse.json({
      system_prompt: a.system_prompt,
      first_message: a.first_message,
      name: a.name,
      language: a.language,
      voice_id: a.voice_id,
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "elevenlabs_error" },
      { status: 502 }
    );
  }
}

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  const res = await loadAgent(params.id);
  if ("error" in res) return NextResponse.json({ error: res.error }, { status: res.status });
  try {
    await updateElevenAgent(res.agent.elevenlabs_agent_id!, {
      system_prompt: res.agent.system_prompt,
      first_message: res.agent.first_message,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "elevenlabs_error" },
      { status: 502 }
    );
  }
}
