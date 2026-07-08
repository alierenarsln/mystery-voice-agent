import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getVapiAssistant, updateVapiAssistant } from "@/lib/vapi";

export const runtime = "nodejs";

// Agent ↔ Vapi bridge. The browser never holds VAPI_API_KEY; it calls here and
// we resolve the agent's vapi_assistant_id under the caller's RLS (so you can
// only touch your own org's agents), then talk to Vapi server-side.
//
//   GET  /api/agents/:id/vapi  → pull the live system prompt + first message
//   POST /api/agents/:id/vapi  → push the stored prompt + first message to Vapi

async function loadAgent(id: string) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "unauthorized" as const, status: 401 };

  const { data, error } = await supabase
    .from("agents")
    .select("id, vapi_assistant_id, system_prompt, first_message")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return { error: "not_found" as const, status: 404 };
  if (!data.vapi_assistant_id)
    return { error: "no_vapi_assistant" as const, status: 400 };
  return { agent: data };
}

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const res = await loadAgent(params.id);
  if ("error" in res) return NextResponse.json({ error: res.error }, { status: res.status });
  try {
    const a = await getVapiAssistant(res.agent.vapi_assistant_id!);
    const system_prompt =
      a.model?.messages?.find((m) => m.role === "system")?.content ?? "";
    return NextResponse.json({
      system_prompt,
      first_message: a.firstMessage ?? "",
      name: a.name ?? null,
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "vapi_error" },
      { status: 502 }
    );
  }
}

export async function POST(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const res = await loadAgent(params.id);
  if ("error" in res) return NextResponse.json({ error: res.error }, { status: res.status });
  try {
    await updateVapiAssistant(res.agent.vapi_assistant_id!, {
      systemPrompt: res.agent.system_prompt,
      firstMessage: res.agent.first_message,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "vapi_error" },
      { status: 502 }
    );
  }
}
