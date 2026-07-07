import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase-server";
import { createOutboundCall } from "@/lib/vapi";
import type { Scenario, Target } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

// Business days remaining in the current month (rough — calendar-based).
function businessDaysLeft(now: Date): number {
  const year = now.getFullYear();
  const month = now.getMonth();
  const lastDay = new Date(year, month + 1, 0).getDate();
  let count = 0;
  for (let d = now.getDate(); d <= lastDay; d++) {
    const dow = new Date(year, month, d).getDay();
    if (dow !== 0 && dow !== 6) count++;
  }
  return Math.max(1, count);
}

export async function GET(request: NextRequest) {
  return handle(request);
}
// Vercel Cron issues GET; allow POST for manual triggering too.
export async function POST(request: NextRequest) {
  return handle(request);
}

async function handle(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const dryRun = new URL(request.url).searchParams.get("dry") === "1";
  const admin = createSupabaseAdminClient();

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  // Active targets across all orgs (service role bypasses RLS).
  const { data: targets } = await admin
    .from("targets")
    .select("*")
    .eq("active", true);

  // Active scenarios (we pick a language-matching one per target).
  const { data: scenarios } = await admin
    .from("scenarios")
    .select("*")
    .eq("active", true);

  const daysLeft = businessDaysLeft(now);
  const scheduled: Array<Record<string, unknown>> = [];
  const skipped: Array<Record<string, unknown>> = [];

  for (const target of (targets as Target[]) ?? []) {
    // How many calls placed for this target this month?
    const { count } = await admin
      .from("calls")
      .select("id", { count: "exact", head: true })
      .eq("target_id", target.id)
      .gte("created_at", monthStart);

    const placed = count ?? 0;
    const remaining = target.monthly_calls - placed;
    if (remaining <= 0) {
      skipped.push({ target: target.brand, reason: "quota_reached", placed });
      continue;
    }

    // Spread the remaining calls across the remaining business days so we
    // average `monthly_calls` per month (~2-3) instead of all at once.
    const probability = Math.min(1, remaining / daysLeft);
    if (Math.random() > probability) {
      skipped.push({ target: target.brand, reason: "not_today", probability });
      continue;
    }

    // Pick an active scenario in the same org with matching language.
    const candidates = ((scenarios as Scenario[]) ?? []).filter(
      (s) => s.org_id === target.org_id && s.language === target.language
    );
    if (candidates.length === 0) {
      skipped.push({ target: target.brand, reason: "no_scenario" });
      continue;
    }
    const scenario = candidates[Math.floor(Math.random() * candidates.length)];

    if (dryRun) {
      scheduled.push({
        target: target.brand,
        scenario: scenario.name,
        dryRun: true,
      });
      continue;
    }

    try {
      const vapiCall = await createOutboundCall({
        targetPhone: target.phone_e164,
        scenario,
      });

      await admin.from("calls").insert({
        target_id: target.id,
        scenario_id: scenario.id,
        status: "scheduled",
        scheduled_at: now.toISOString(),
        vapi_call_id: vapiCall.id,
        org_id: target.org_id,
      });

      scheduled.push({
        target: target.brand,
        scenario: scenario.name,
        vapi_call_id: vapiCall.id,
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "unknown";
      skipped.push({ target: target.brand, reason: "vapi_error", message });
    }
  }

  return NextResponse.json({
    ok: true,
    ran_at: now.toISOString(),
    dry_run: dryRun,
    scheduled_count: scheduled.length,
    scheduled,
    skipped,
  });
}
