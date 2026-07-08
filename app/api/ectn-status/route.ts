import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const maxDuration = 20;

// Vapi "server tool" webhook for the GetCTN support agent's check_ectn_status
// function. Vapi POSTs a tool-call payload; we look up the BL number in the
// ectn_certificates table and return a human-readable status in Vapi's format.
//
// Configure on the assistant's tool with server.url = <deployedBase>/api/ectn-status
// (optionally server.secret checked via x-vapi-secret, reusing VAPI_WEBHOOK_SECRET).

const STATUS_TEXT: Record<string, string> = {
  received: "We have received your application and it is queued.",
  under_process: "It is currently under process with the authorities.",
  draft_ready: "The draft certificate is ready and has been sent for your approval.",
  validated: "The certificate has been validated.",
  issued: "The certificate has been issued and shared.",
  on_hold: "It is on hold — our team will contact you about a missing item.",
};

function normalizeBL(s: string): string {
  return (s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Pull the tool-call id + bl_number from either payload shape Vapi may send.
function extractCall(body: Record<string, unknown>): { id?: string; bl?: string } {
  const message = (body.message ?? {}) as Record<string, unknown>;
  const list =
    (message.toolCallList as unknown[]) ??
    (message.toolCalls as unknown[]) ??
    [];
  const first = (list[0] ?? {}) as Record<string, unknown>;
  const id = (first.id as string) ?? (first.toolCallId as string);
  const fn = (first.function as Record<string, unknown>) ?? first;
  let args = fn.arguments ?? first.arguments;
  if (typeof args === "string") {
    try {
      args = JSON.parse(args);
    } catch {
      args = {};
    }
  }
  const bl = ((args ?? {}) as Record<string, unknown>).bl_number as string;
  return { id, bl };
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  const { id, bl } = extractCall(body);
  const say = (result: string) =>
    NextResponse.json({ results: [{ toolCallId: id ?? "unknown", result }] });

  if (!bl || !bl.trim()) {
    return say(
      "Could you tell me your BL (Bill of Lading) number so I can check the status?"
    );
  }

  try {
    const admin = createSupabaseAdminClient();
    const norm = normalizeBL(bl);
    const { data } = await admin
      .from("ectn_certificates")
      .select("bl_number, status, destination, certificate_number, eta_date, note")
      .ilike("bl_number", norm)
      .limit(1)
      .maybeSingle();

    if (!data) {
      return say(
        `I couldn't find a record for BL ${bl} in the system yet. I'll have our team check it and follow up with you directly.`
      );
    }

    const base =
      STATUS_TEXT[data.status] ?? `Current status: ${data.status}.`;
    const dest = data.destination ? ` Destination: ${data.destination}.` : "";
    const eta = data.eta_date ? ` Expected date: ${data.eta_date}.` : "";
    const cert = data.certificate_number
      ? ` Certificate number: ${data.certificate_number}.`
      : "";
    const note = data.note ? ` Note: ${data.note}` : "";
    return say(`For BL ${data.bl_number}: ${base}${dest}${eta}${cert}${note}`);
  } catch (e) {
    // TEMP debug: with ?debug=1 return the real error to diagnose env issues.
    if (new URL(request.url).searchParams.get("debug") === "1") {
      const msg = e instanceof Error ? e.message : String(e);
      return say(
        `DEBUG hasKey=${!!process.env.SUPABASE_SERVICE_KEY} hasUrl=${!!process.env
          .NEXT_PUBLIC_SUPABASE_URL} err=${msg}`
      );
    }
    return say(
      "I'm having trouble reaching the system right now — let me connect you with our team to check the status."
    );
  }
}
