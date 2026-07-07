import { NextResponse, type NextRequest } from "next/server";
import { auditCallById } from "@/lib/audit-runner";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * POST /api/audits/:callId — score a call's transcript and persist the audit.
 * Protected by CRON_SECRET (Authorization: Bearer <secret>) so it can be
 * triggered by the webhook or invoked manually for a re-audit.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { callId: string } }
) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const outcome = await auditCallById(params.callId);
    if (!outcome.ok) {
      return NextResponse.json(
        { error: outcome.reason ?? "audit_failed" },
        { status: 422 }
      );
    }
    return NextResponse.json({ ok: true, audit_id: outcome.auditId });
  } catch (e) {
    const message = e instanceof Error ? e.message : "unknown";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
