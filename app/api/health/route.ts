import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Always-200 liveness endpoint for the Coolify health check.
// Bypasses middleware (matcher excludes /api) and needs no auth/env.
export function GET() {
  return NextResponse.json({ ok: true, service: "mystery-voice", ts: Date.now() });
}

export function HEAD() {
  return new NextResponse(null, { status: 200 });
}
