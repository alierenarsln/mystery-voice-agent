import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { listBookings } from "@/lib/calcom";

export const runtime = "nodejs";

// Dashboard: list appointments booked via the ElevenLabs agent (Cal.com).
export async function GET() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  try {
    const bookings = await listBookings();
    return NextResponse.json({ bookings });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "error", bookings: [] },
      { status: 200 }
    );
  }
}
