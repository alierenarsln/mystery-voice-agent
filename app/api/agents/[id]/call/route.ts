import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { firstElevenPhoneNumberId, startElevenOutboundCall } from "@/lib/elevenlabs";

export const runtime = "nodejs";

// Start a real outbound call from the dashboard. Session-gated; resolves the
// product's ElevenLabs agent (under RLS) + the connected phone number, then
// dials the given number via ElevenLabs (server-side, key never exposed).

const PHONE_RE = /^\+[1-9]\d{6,15}$/;

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
  const to = String(body.to_number ?? "").replace(/\s/g, "");
  if (!PHONE_RE.test(to)) {
    return NextResponse.json({ error: "Geçerli bir numara girin (+90…)" }, { status: 400 });
  }

  const { data: agent } = await supabase
    .from("agents")
    .select("id, elevenlabs_agent_id")
    .eq("id", params.id)
    .maybeSingle();
  if (!agent?.elevenlabs_agent_id) {
    return NextResponse.json({ error: "Bu ürüne ElevenLabs ajanı bağlı değil." }, { status: 400 });
  }

  try {
    const phoneId = await firstElevenPhoneNumberId();
    if (!phoneId) {
      return NextResponse.json(
        { error: "ElevenLabs'e bağlı telefon numarası yok." },
        { status: 400 }
      );
    }
    const res = await startElevenOutboundCall(agent.elevenlabs_agent_id, phoneId, to);
    return NextResponse.json({ ok: true, ...res });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "call_error" },
      { status: 502 }
    );
  }
}
