import { NextResponse, type NextRequest } from "next/server";
import { getAvailability } from "@/lib/calcom";

export const runtime = "nodejs";

// Webhook tool for the ElevenLabs agent: "check_availability(date)".
// Protected by a shared secret sent as the x-tool-secret header.

function authed(req: NextRequest): boolean {
  const secret = process.env.BOOKING_TOOL_SECRET;
  if (!secret) return true;
  return req.headers.get("x-tool-secret") === secret;
}

export async function POST(req: NextRequest) {
  if (!authed(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    /* empty body ok */
  }
  try {
    const date = body.date ? String(body.date) : undefined;
    const available = await getAvailability(date);
    return NextResponse.json({ available });
  } catch (e) {
    return NextResponse.json(
      { available: "Sorry, I couldn't retrieve availability right now." , error: e instanceof Error ? e.message : "error" },
      { status: 200 }
    );
  }
}
