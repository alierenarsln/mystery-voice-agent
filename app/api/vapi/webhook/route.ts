import { NextResponse, type NextRequest } from "next/server";
import { createHash, timingSafeEqual } from "crypto";
import { createSupabaseAdminClient } from "@/lib/supabase-server";
import { auditCallById } from "@/lib/audit-runner";

export const runtime = "nodejs";
export const maxDuration = 60;

// Vapi sends the configured Server URL secret in the `x-vapi-secret` header.
function verifySignature(req: NextRequest): boolean {
  const expected = process.env.VAPI_WEBHOOK_SECRET;
  if (!expected) return true; // no secret configured → skip (dev)
  const got = req.headers.get("x-vapi-secret") ?? "";
  const a = createHash("sha256").update(got).digest();
  const b = createHash("sha256").update(expected).digest();
  return a.length === b.length && timingSafeEqual(a, b);
}

// Defensively pull a field from several possible locations in the payload.
function pick<T = unknown>(obj: Record<string, unknown>, paths: string[]): T | undefined {
  for (const path of paths) {
    let cur: unknown = obj;
    for (const seg of path.split(".")) {
      if (cur && typeof cur === "object" && seg in (cur as object)) {
        cur = (cur as Record<string, unknown>)[seg];
      } else {
        cur = undefined;
        break;
      }
    }
    if (cur !== undefined && cur !== null) return cur as T;
  }
  return undefined;
}

export async function POST(request: NextRequest) {
  if (!verifySignature(request)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  const message = (body.message ?? {}) as Record<string, unknown>;
  const type = message.type as string | undefined;

  // Only act on the final report; ack everything else so Vapi stops retrying.
  if (type !== "end-of-call-report") {
    return NextResponse.json({ ok: true, ignored: type ?? "unknown" });
  }

  const vapiCallId = pick<string>(message, ["call.id", "callId", "call.orgId"]);
  if (!vapiCallId) {
    return NextResponse.json({ error: "no call id" }, { status: 400 });
  }

  const transcript = pick<string>(message, [
    "artifact.transcript",
    "transcript",
    "call.artifact.transcript",
  ]);
  const recordingUrl = pick<string>(message, [
    "artifact.recordingUrl",
    "recordingUrl",
    "artifact.recording.url",
    "call.artifact.recordingUrl",
  ]);
  const cost = pick<number>(message, ["cost", "call.cost"]);
  let durationSec = pick<number>(message, ["durationSeconds", "call.durationSeconds"]);
  const startedAt = pick<string>(message, ["startedAt", "call.startedAt"]);
  const endedAt = pick<string>(message, ["endedAt", "call.endedAt"]);
  if (durationSec == null && startedAt && endedAt) {
    durationSec = Math.max(
      0,
      Math.round((new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 1000)
    );
  }

  const admin = createSupabaseAdminClient();

  // Match the call we started earlier by vapi_call_id.
  const { data: call } = await admin
    .from("calls")
    .select("id, org_id")
    .eq("vapi_call_id", vapiCallId)
    .maybeSingle();

  if (!call) {
    // We didn't originate this call — ack so Vapi doesn't keep retrying.
    return NextResponse.json({ ok: true, note: "unknown call" });
  }

  // Archive the recording into the private "recordings" bucket (best-effort).
  let archivedPath: string | null = null;
  if (recordingUrl) {
    try {
      const res = await fetch(recordingUrl);
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        const path = `${call.org_id}/${call.id}.mp3`;
        const { error: upErr } = await admin.storage
          .from("recordings")
          .upload(path, buf, {
            contentType: res.headers.get("content-type") ?? "audio/mpeg",
            upsert: true,
          });
        if (!upErr) archivedPath = path;
      }
    } catch {
      // non-fatal
    }
  }

  await admin
    .from("calls")
    .update({
      status: "completed",
      transcript: transcript ?? null,
      recording_url: recordingUrl ?? null,
      cost: cost ?? null,
      duration_sec: durationSec ?? null,
      started_at: startedAt ?? null,
      ended_at: endedAt ?? null,
    })
    .eq("id", call.id);

  // Trigger the audit (in-process; robust on serverless).
  let auditOk = false;
  try {
    const outcome = await auditCallById(call.id);
    auditOk = outcome.ok;
  } catch {
    auditOk = false;
  }

  return NextResponse.json({
    ok: true,
    call_id: call.id,
    archived: archivedPath,
    audited: auditOk,
  });
}
