import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-server";
import { notifySlack } from "@/lib/notify";

export const runtime = "nodejs";

// Public "Demo İste" form endpoint. Same-origin (marketing landing), no auth:
// it only CREATES a demo-request lead. Stored via the admin client under the
// platform org so the dashboard can read it.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const name = body.name ? String(body.name).slice(0, 120) : null;
  const company = body.company ? String(body.company).slice(0, 160) : null;
  const phone = body.phone ? String(body.phone).slice(0, 40) : null;
  const message = body.message ? String(body.message).slice(0, 2000) : null;
  const honeypot = String(body.website ?? "").trim(); // bots fill this

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "geçerli e-posta girin" }, { status: 400 });
  }
  if (honeypot) {
    return NextResponse.json({ ok: true }); // drop silently
  }

  try {
    const admin = createSupabaseAdminClient();
    const { error } = await admin.from("demo_requests").insert({
      name,
      email,
      company,
      phone,
      message,
      source: "landing",
    });
    if (error) throw error;
    void notifySlack(
      `📩 *Yeni demo talebi*\n${name ?? "—"} · ${email}${company ? ` · ${company}` : ""}${phone ? ` · ${phone}` : ""}${message ? `\n> ${message}` : ""}`
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
