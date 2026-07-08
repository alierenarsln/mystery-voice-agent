import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient, createSupabaseAdminClient } from "@/lib/supabase-server";

export const runtime = "nodejs";

// Schedule a mystery-shopper call from the dashboard. `calls` is read-only under
// RLS (writes go through the service role), so we authenticate the user via
// their session, resolve their org, verify the target+scenario belong to that
// org, then insert the scheduled row with the admin client.

export async function POST(request: NextRequest) {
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

  const targetId = String(body.target_id ?? "");
  const scenarioId = String(body.scenario_id ?? "");
  const scheduledAt = body.scheduled_at ? new Date(String(body.scheduled_at)) : null;
  if (!targetId || !scenarioId) {
    return NextResponse.json({ error: "target_id ve scenario_id zorunlu" }, { status: 400 });
  }
  if (!scheduledAt || Number.isNaN(scheduledAt.getTime())) {
    return NextResponse.json({ error: "geçersiz tarih" }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();

  const { data: profile } = await admin
    .from("profiles")
    .select("org_id")
    .eq("id", user.id)
    .maybeSingle();
  const orgId = profile?.org_id;
  if (!orgId) return NextResponse.json({ error: "org yok" }, { status: 400 });

  // Both must belong to the caller's org.
  const [tRes, sRes] = await Promise.all([
    admin.from("targets").select("id").eq("id", targetId).eq("org_id", orgId).maybeSingle(),
    admin.from("scenarios").select("id").eq("id", scenarioId).eq("org_id", orgId).maybeSingle(),
  ]);
  if (!tRes.data || !sRes.data) {
    return NextResponse.json({ error: "hedef/senaryo bu org'a ait değil" }, { status: 403 });
  }

  const { data, error } = await admin
    .from("calls")
    .insert({
      target_id: targetId,
      scenario_id: scenarioId,
      status: "scheduled",
      scheduled_at: scheduledAt.toISOString(),
      org_id: orgId,
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, id: data.id });
}
