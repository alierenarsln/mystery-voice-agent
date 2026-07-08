// Orchestrates: load call+scenario → run LLM audit → persist. SERVER ONLY.
import { createSupabaseAdminClient } from "./supabase-server";
import { runAudit, type AuditResult } from "./audit";
import type { RubricItem } from "./types";

export interface AuditRunOutcome {
  ok: boolean;
  auditId?: string;
  reason?: string;
}

/**
 * Score the given call and upsert its audit row. Idempotent: any existing
 * audit for the call is replaced.
 */
export async function auditCallById(callId: string): Promise<AuditRunOutcome> {
  const admin = createSupabaseAdminClient();

  const { data: call, error } = await admin
    .from("calls")
    .select("*, scenario:scenarios(*), target:targets(brand)")
    .eq("id", callId)
    .maybeSingle();

  if (error || !call) {
    return { ok: false, reason: "call_not_found" };
  }
  if (!call.transcript || !String(call.transcript).trim()) {
    return { ok: false, reason: "no_transcript" };
  }

  const scenario = (call as { scenario?: unknown }).scenario as
    | { rubric?: RubricItem[]; goal?: string | null; must_ask?: string[]; language?: "tr" | "en" }
    | null;

  const result = await runAudit({
    transcript: String(call.transcript),
    rubric: scenario?.rubric ?? [],
    language: scenario?.language ?? "tr",
    scenarioGoal: scenario?.goal ?? null,
    mustAsk: scenario?.must_ask ?? [],
  });

  // Replace any prior audit for this call.
  await admin.from("audits").delete().eq("call_id", callId);

  const { data: inserted, error: insErr } = await admin
    .from("audits")
    .insert({
      call_id: callId,
      overall_score: result.overall_score,
      scores: result.scores,
      strengths: result.strengths,
      weaknesses: result.weaknesses,
      summary: result.summary,
      red_flags: result.red_flags,
      org_id: call.org_id,
    })
    .select("id")
    .single();

  if (insErr) {
    return { ok: false, reason: insErr.message };
  }

  // Fire-and-forget alert on low-scoring calls (A7). No-op unless
  // ALERT_WEBHOOK_URL is set (e.g. a Slack incoming webhook).
  const brand =
    ((call as { target?: { brand?: string } }).target?.brand) ?? "bilinmeyen firma";
  void maybeAlertLowScore(result, callId, brand);

  return { ok: true, auditId: inserted?.id };
}

/** POST a Slack-style alert when a mystery-shopper call scores below threshold. */
async function maybeAlertLowScore(
  result: AuditResult,
  callId: string,
  brand: string
): Promise<void> {
  const url = process.env.ALERT_WEBHOOK_URL;
  if (!url) return;
  const threshold = Number(process.env.LOW_SCORE_THRESHOLD ?? "50");
  if (!Number.isFinite(result.overall_score) || result.overall_score >= threshold) {
    return;
  }
  const flags = result.red_flags?.length
    ? `\n🚩 ${result.red_flags.join(" · ")}`
    : "";
  const text =
    `⚠️ Düşük gizli-müşteri skoru: *${result.overall_score}/100* — ${brand}` +
    `\n${result.summary ?? ""}${flags}\ncall: ${callId}`;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
  } catch {
    // non-fatal
  }
}
