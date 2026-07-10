import { NextResponse, type NextRequest } from "next/server";
import { createBooking } from "@/lib/calcom";

export const runtime = "nodejs";

// Webhook tool for the ElevenLabs agent: "book_appointment(date, name, email, notes)".
// Protected by a shared secret sent as the x-tool-secret header.

function authed(req: NextRequest): boolean {
  const secret = process.env.BOOKING_TOOL_SECRET;
  if (!secret) return true;
  return req.headers.get("x-tool-secret") === secret;
}

export async function POST(req: NextRequest) {
  if (!authed(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
  const start = String(body.date ?? body.start ?? "");
  const name = String(body.name ?? "");
  const email = String(body.email ?? "");
  const notes = body.notes ? String(body.notes) : undefined;
  if (!start || !name || !email) {
    return NextResponse.json(
      { result: "I still need the date, your name and email to book the appointment." },
      { status: 200 }
    );
  }
  try {
    const result = await createBooking({ start, name, email, notes });
    return NextResponse.json({ result });
  } catch (e) {
    return NextResponse.json(
      { result: "I couldn't complete the booking — that slot may be taken. Please try another time.", error: e instanceof Error ? e.message : "error" },
      { status: 200 }
    );
  }
}
