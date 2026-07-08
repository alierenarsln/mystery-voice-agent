"use client";

import * as React from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate, scoreText, scoreFill, verdictFor } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { KpiCard } from "@/components/ui/kpi-card";
import { Badge } from "@/components/ui/badge";
import { StateView } from "@/components/ui/state-view";
import { Skeleton, SkeletonCard } from "@/components/ui/skeleton";
import { ScoreTrendChart, type TrendPoint } from "@/components/score-trend-chart";
import { Button } from "@/components/ui/button";
import type { Call, Audit, Agent } from "@/lib/types";
import {
  Phone,
  Gauge,
  Flag,
  Target as TargetIcon,
  PhoneOff,
  TriangleAlert,
  ChevronRight,
  Boxes,
  Settings2,
} from "lucide-react";

type CallRow = Omit<Call, "target" | "scenario" | "audit"> & {
  target: { brand: string; phone_e164: string } | null;
  scenario: { name: string } | null;
  audits: Audit[] | null;
};

export default function OverviewPage() {
  const { lang } = useLang();
  const [rows, setRows] = React.useState<CallRow[]>([]);
  const [activeTargets, setActiveTargets] = React.useState(0);
  const [agents, setAgents] = React.useState<Agent[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");

  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    (async () => {
      try {
        const [callsRes, targetsRes, agentsRes] = await Promise.all([
          supabase
            .from("calls")
            .select(
              "*, target:targets(brand, phone_e164), scenario:scenarios(name), audits(*)"
            )
            .order("created_at", { ascending: false })
            .limit(50),
          supabase
            .from("targets")
            .select("id", { count: "exact", head: true })
            .eq("active", true),
          supabase
            .from("agents")
            .select("*")
            .order("category", { ascending: true })
            .order("created_at", { ascending: true }),
        ]);
        if (callsRes.error) throw callsRes.error;
        const calls = (callsRes.data as CallRow[]) ?? [];
        setRows(calls);
        setActiveTargets(targetsRes.count ?? 0);
        setAgents((agentsRes.data as Agent[]) ?? []);
        setState(calls.length === 0 ? "empty" : "ready");
      } catch {
        setState("error");
      }
    })();
  }, []);

  const audited = rows.map((r) => r.audits?.[0]).filter((a): a is Audit => !!a);
  const avgScore =
    audited.length > 0
      ? Math.round(audited.reduce((s, a) => s + (a.overall_score ?? 0), 0) / audited.length)
      : null;
  const redFlags = audited.reduce(
    (s, a) => s + (Array.isArray(a.red_flags) ? a.red_flags.length : 0),
    0
  );

  const trend: TrendPoint[] = [...rows]
    .filter((r) => r.audits?.[0])
    .reverse()
    .map((r) => ({
      label: formatDate(r.created_at, lang === "tr" ? "tr-TR" : "en-US").slice(0, 5),
      score: r.audits![0].overall_score ?? 0,
    }));

  // Scenario breakdown: average score per scenario name.
  const byScenario = new Map<string, { sum: number; n: number }>();
  for (const r of rows) {
    const name = r.scenario?.name;
    const sc = r.audits?.[0]?.overall_score;
    if (name && typeof sc === "number") {
      const cur = byScenario.get(name) ?? { sum: 0, n: 0 };
      cur.sum += sc;
      cur.n += 1;
      byScenario.set(name, cur);
    }
  }
  const scenarioBars = Array.from(byScenario.entries())
    .map(([name, v]) => ({ name, score: Math.round(v.sum / v.n) }))
    .slice(0, 5);

  const recent = rows.slice(0, 5);

  if (state === "loading") {
    return (
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} lines={2} />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Panel title=" ">
            <Skeleton variant="block" height={180} />
          </Panel>
          <SkeletonCard lines={5} />
        </div>
        <SkeletonCard lines={5} />
      </div>
    );
  }

  if (state === "error") {
    return (
      <Panel>
        <StateView
          tone="error"
          icon={<TriangleAlert size={26} />}
          title={t(lang, "overview.error")}
          description="Gösterge paneli verilerine ulaşılamadı. Lütfen tekrar deneyin."
        />
      </Panel>
    );
  }

  const kpis: {
    label: string;
    value: React.ReactNode;
    icon: React.ReactNode;
    colored: number | null;
  }[] = [
    { label: t(lang, "kpi.totalCalls"), value: rows.length, icon: <Phone size={16} />, colored: null },
    {
      label: t(lang, "kpi.avgScore"),
      value: avgScore ?? "—",
      icon: <Gauge size={16} />,
      colored: avgScore,
    },
    { label: t(lang, "kpi.redFlags"), value: redFlags, icon: <Flag size={16} />, colored: null },
    { label: t(lang, "kpi.activeTargets"), value: activeTargets, icon: <TargetIcon size={16} />, colored: null },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <KpiCard
            key={k.label}
            label={k.label}
            value={
              k.colored != null ? (
                <span style={{ color: scoreText(k.colored) }}>{k.value}</span>
              ) : (
                k.value
              )
            }
            icon={k.icon}
            hint={lang === "tr" ? "son 50 arama" : "last 50 calls"}
          />
        ))}
      </div>

      <Panel
        title={
          <span className="flex items-center gap-2">
            <Boxes size={16} /> {t(lang, "overview.agents")}
          </span>
        }
        description={t(lang, "overview.agentsDesc")}
      >
        {agents.length === 0 ? (
          <div className="flex items-center justify-between py-1">
            <span style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
              {t(lang, "agents.empty.desc")}
            </span>
            <Link href="/app/agents">
              <Button variant="outline" size="sm">
                <Settings2 size={15} /> {t(lang, "agents.seed")}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(["live", "draft", "planned"] as const).map((s) => {
                const n = agents.filter((a) => a.status === s).length;
                if (!n) return null;
                const tone = s === "live" ? "success" : s === "draft" ? "warning" : "neutral";
                return (
                  <Badge key={s} tone={tone} dot>
                    {n} {t(lang, `agents.status.${s}` as never)}
                  </Badge>
                );
              })}
              <span className="flex-1" />
              <Link href="/app/agents">
                <Button variant="ghost" size="sm">
                  {t(lang, "nav.agents")} <ChevronRight size={15} />
                </Button>
              </Link>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {agents.slice(0, 6).map((a) => (
                <Link
                  key={a.id}
                  href={`/app/agents/${a.id}`}
                  className="flex items-center justify-between gap-2 rounded-md px-3 py-2 transition-colors hover:bg-muted"
                  style={{ border: "1px solid var(--border)" }}
                >
                  <span
                    className="truncate"
                    style={{ font: "var(--text-label)", color: "var(--foreground)" }}
                  >
                    {a.name}
                  </span>
                  <Badge
                    tone={a.status === "live" ? "success" : a.status === "draft" ? "warning" : "neutral"}
                    dot
                  >
                    {t(lang, `agents.status.${a.status}` as never)}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Panel>

      {state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<PhoneOff size={26} />}
            title={t(lang, "overview.empty.title")}
            description={t(lang, "overview.empty.desc")}
          />
        </Panel>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <Panel title={t(lang, "overview.trend")} description={lang === "tr" ? "Puanlanan aramalar" : "Scored calls"}>
              <ScoreTrendChart data={trend} />
            </Panel>
            <Panel
              title={lang === "tr" ? "Senaryo kırılımı" : "Scenario breakdown"}
              description={lang === "tr" ? "Ortalama skor" : "Average score"}
            >
              {scenarioBars.length === 0 ? (
                <p className="py-4 text-sm text-muted-foreground">—</p>
              ) : (
                <div className="mt-1 flex flex-col gap-3">
                  {scenarioBars.map((s) => (
                    <div key={s.name} className="flex flex-col gap-1.5">
                      <div
                        className="flex justify-between"
                        style={{ font: "var(--text-caption)", color: "var(--foreground)" }}
                      >
                        <span className="truncate">{s.name}</span>
                        <span style={{ fontFamily: "var(--font-mono)", color: scoreText(s.score) }}>
                          {s.score}
                        </span>
                      </div>
                      <div
                        style={{
                          height: 7,
                          borderRadius: "var(--radius-full)",
                          background: "var(--muted)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${s.score}%`,
                            height: "100%",
                            background: scoreFill(s.score),
                            borderRadius: "var(--radius-full)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Panel>
          </div>

          <Panel
            title={t(lang, "overview.recent")}
            description={lang === "tr" ? "En son puanlanan aramalar" : "Latest scored calls"}
          >
            <div className="flex flex-col">
              {recent.map((c, i) => {
                const score = c.audits?.[0]?.overall_score;
                const v = verdictFor(score);
                const brand = c.target?.brand ?? "—";
                const initials = brand
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <Link
                    key={c.id}
                    href={`/app/calls/${c.id}`}
                    className="grid items-center gap-3 rounded-md transition-colors hover:bg-muted"
                    style={{
                      gridTemplateColumns: "1fr 150px 70px 92px 24px",
                      padding: "12px 8px",
                      borderTop: i ? "1px solid var(--border)" : "none",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex flex-none items-center justify-center"
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          background: "var(--accent)",
                          color: "var(--accent-foreground)",
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                      >
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate" style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                          {brand}
                        </div>
                        <div className="truncate" style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                          {c.scenario?.name ?? "—"}
                        </div>
                      </div>
                    </div>
                    <span
                      className="truncate"
                      style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted-foreground)" }}
                    >
                      {c.target?.phone_e164 ?? "—"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 16,
                        fontWeight: 600,
                        color: score != null ? scoreText(score) : "var(--muted-foreground)",
                      }}
                    >
                      {score ?? "—"}
                    </span>
                    <Badge tone={score != null ? v.tone : "neutral"} dot>
                      {score != null ? v.label : t(lang, `status.${c.status}` as never)}
                    </Badge>
                    <ChevronRight size={16} color="var(--muted-foreground)" />
                  </Link>
                );
              })}
            </div>
          </Panel>
        </>
      )}
    </div>
  );
}
