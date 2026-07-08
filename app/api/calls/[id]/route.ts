import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient, createSupabaseAdminClient } from "@/lib/supabase-server";

export const runtime = "nodejs";

// Edit / cancel a SCHEDULED call from the dashboard. `calls` is read-only under
// RLS, so we auth the user via session, verify the row belongs to their org and
// is still pending, then mutate with the admin client.

async function authed(request: NextRequest, id: string) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "unauthorized" as const, status: 401 };

  const admin = createSupabaseAdminClient();
  const { data: profile } = await admin
    .from("profiles")
    .select("org_id")
    .eq("id", user.id)
    .maybeSingle();
  const orgId = profile?.org_id;
  if (!orgId) return { error: "org yok" as const, status: 400 };

  const { data: call } = await admin
    .from("calls")
    .select("id, org_id, status")
    .eq("id", id)
    .maybeSingle();
  if (!call || call.org_id !== orgId) return { error: "bulunamadı" as const, status: 404 };
  if (!["scheduled", "queued"].includes(call.status)) {
    return { error: "yalnızca planlanmış arama düzenlenebilir" as const, status: 409 };
  }
  return { admin, orgId, call };
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const a = await authed(request, params.id);
  if ("error" in a) return NextResponse.json({ error: a.error }, { status: a.status });
  const { error } = await a.admin.from("calls").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const a = await authed(request, params.id);
  if ("error" in a) return NextResponse.json({ error: a.error }, { status: a.status });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  const patch: Record<string, unknown> = {};
  if (body.target_id) {
    const { data } = await a.admin
      .from("targets").select("id").eq("id", String(body.target_id)).eq("org_id", a.orgId).maybeSingle();
    if (!data) return NextResponse.json({ error: "hedef bu org'a ait değil" }, { status: 403 });
    patch.target_id = String(body.target_id);
  }
  if (body.scenario_id) {
    const { data } = await a.admin
      .from("scenarios").select("id").eq("id", String(body.scenario_id)).eq("org_id", a.orgId).maybeSingle();
    if (!data) return NextResponse.json({ error: "senaryo bu org'a ait değil" }, { status: 403 });
    patch.scenario_id = String(body.scenario_id);
  }
  if (body.scheduled_at) {
    const d = new Date(String(body.scheduled_at));
    if (Number.isNaN(d.getTime())) return NextResponse.json({ error: "geçersiz tarih" }, { status: 400 });
    patch.scheduled_at = d.toISOString();
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "değişiklik yok" }, { status: 400 });
  }

  const { error } = await a.admin.from("calls").update(patch).eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
