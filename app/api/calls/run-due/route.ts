import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-server";
import { firstElevenPhoneNumberId, startElevenOutboundCall } from "@/lib/elevenlabs";

export const runtime = "nodejs";
export const maxDuration = 60;

// Cron: place any scheduled calls whose time has come. Protected by CRON_SECRET.
// Point a scheduler (Vercel Cron, n8n schedule, etc.) at this endpoint, e.g.
//   POST /api/calls/run-due   Authorization: Bearer <CRON_SECRET>   every 5 min
//
// Calls are placed via the first ElevenLabs-linked agent (working telephony);
// each due call's target number is dialled and the row flipped to 'queued'.

export async function POST(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  const nowIso = new Date().toISOString();

  const { data: due } = await admin
    .from("calls")
    .select("id, org_id, target:targets(phone_e164, brand)")
    .eq("status", "scheduled")
    .lte("scheduled_at", nowIso)
    .limit(20);

  if (!due || due.length === 0) {
    return NextResponse.json({ ok: true, placed: 0, note: "no due calls" });
  }

  // Resolve an ElevenLabs caller agent + connected phone number once.
  const { data: caller } = await admin
    .from("agents")
    .select("elevenlabs_agent_id")
    .not("elevenlabs_agent_id", "is", null)
    .limit(1)
    .maybeSingle();
  const agentId = caller?.elevenlabs_agent_id as string | undefined;
  const phoneId = agentId ? await firstElevenPhoneNumberId() : null;
  if (!agentId || !phoneId) {
    return NextResponse.json(
      { error: "no ElevenLabs agent / phone number configured" },
      { status: 400 }
    );
  }

  const results: { id: string; ok: boolean; error?: string }[] = [];
  for (const call of due) {
    const target = (call as { target?: { phone_e164?: string } }).target;
    const phone = target?.phone_e164;
    if (!phone) {
      results.push({ id: call.id, ok: false, error: "no phone" });
      continue;
    }
    try {
      const r = await startElevenOutboundCall(agentId, phoneId, phone.replace(/\s/g, ""));
      await admin
        .from("calls")
        .update({ status: "queued", vapi_call_id: r.conversation_id ?? null })
        .eq("id", call.id);
      results.push({ id: call.id, ok: true });
    } catch (e) {
      results.push({ id: call.id, ok: false, error: e instanceof Error ? e.message : "call_error" });
    }
  }

  return NextResponse.json({ ok: true, placed: results.filter((r) => r.ok).length, results });
}
