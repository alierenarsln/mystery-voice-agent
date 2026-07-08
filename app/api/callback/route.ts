import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-server";
import { notifySlack } from "@/lib/notify";

export const runtime = "nodejs";

// Public endpoint for the embeddable Geri-Arama widget. The widget lives on a
// customer's own site (cross-origin), so we allow CORS and insert via the admin
// client under the org_id baked into the embed snippet. No auth: it only ever
// CREATES a pending callback request — never reads or mutates existing data.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400, headers: CORS });
  }

  const org = String(body.org ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const name = body.name ? String(body.name).slice(0, 120) : null;
  const note = body.note ? String(body.note).slice(0, 1000) : null;
  const source = body.source ? String(body.source).slice(0, 300) : null;
  // Honeypot: bots fill hidden fields. Ack silently so they don't retry.
  const honeypot = String(body.company ?? "").trim();

  if (!UUID_RE.test(org)) {
    return NextResponse.json({ error: "invalid org" }, { status: 400, headers: CORS });
  }
  if (phone.replace(/[^0-9+]/g, "").length < 7) {
    return NextResponse.json({ error: "invalid phone" }, { status: 400, headers: CORS });
  }
  if (honeypot) {
    return NextResponse.json({ ok: true }, { headers: CORS }); // drop silently
  }

  try {
    const admin = createSupabaseAdminClient();
    const { error } = await admin.from("callback_requests").insert({
      org_id: org,
      name,
      phone: phone.slice(0, 40),
      note,
      source,
      agent_key: "callback-widget",
    });
    if (error) throw error;
    void notifySlack(
      `📞 *Yeni geri-arama talebi*\n${name ?? "—"} · ${phone}${note ? `\n> ${note}` : ""}${source ? `\n_${source}_` : ""}`
    );
    return NextResponse.json({ ok: true }, { headers: CORS });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500, headers: CORS });
  }
}
