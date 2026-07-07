"use client";

import * as React from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate, scoreColor } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScoreTrendChart, type TrendPoint } from "@/components/score-trend-chart";
import { StatusBadge } from "@/components/status-badge";
import type { Call, Audit } from "@/lib/types";
import { Phone, Gauge, Flag, Target as TargetIcon } from "lucide-react";

type CallRow = Omit<Call, "target" | "scenario" | "audit"> & {
  target: { brand: string } | null;
  scenario: { name: string } | null;
  audits: Audit[] | null;
};

export default function OverviewPage() {
  const { lang } = useLang();
  const [rows, setRows] = React.useState<CallRow[]>([]);
  const [activeTargets, setActiveTargets] = React.useState(0);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    (async () => {
      const [{ data: calls }, { count }] = await Promise.all([
        supabase
          .from("calls")
          .select(
            "*, target:targets(brand), scenario:scenarios(name), audits(*)"
          )
          .order("created_at", { ascending: false })
          .limit(50),
        supabase
          .from("targets")
          .select("id", { count: "exact", head: true })
          .eq("active", true),
      ]);
      setRows((calls as CallRow[]) ?? []);
      setActiveTargets(count ?? 0);
      setLoading(false);
    })();
  }, []);

  const audited = rows
    .map((r) => r.audits?.[0])
    .filter((a): a is Audit => !!a);

  const avgScore =
    audited.length > 0
      ? Math.round(
          audited.reduce((s, a) => s + (a.overall_score ?? 0), 0) /
            audited.length
        )
      : null;

  const redFlags = audited.reduce(
    (s, a) => s + (Array.isArray(a.red_flags) ? a.red_flags.length : 0),
    0
  );

  // Trend: oldest → newest audited calls.
  const trend: TrendPoint[] = [...rows]
    .filter((r) => r.audits?.[0])
    .reverse()
    .map((r) => ({
      label: formatDate(r.created_at, lang === "tr" ? "tr-TR" : "en-US").slice(0, 5),
      score: r.audits![0].overall_score ?? 0,
    }));

  const recent = rows.slice(0, 5);

  const kpis = [
    { label: t(lang, "kpi.totalCalls"), value: rows.length, icon: Phone },
    {
      label: t(lang, "kpi.avgScore"),
      value: avgScore ?? "—",
      icon: Gauge,
      colored: true,
    },
    { label: t(lang, "kpi.redFlags"), value: redFlags, icon: Flag },
    { label: t(lang, "kpi.activeTargets"), value: activeTargets, icon: TargetIcon },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-primary dark:text-foreground">
        {t(lang, "nav.overview")}
      </h1>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label}>
              <CardContent className="flex items-center gap-4 p-5">
                <div className="rounded-lg bg-accent/10 p-2.5 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div
                    className={
                      "text-2xl font-bold " +
                      (k.colored && typeof k.value === "number"
                        ? scoreColor(k.value as number)
                        : "text-foreground")
                    }
                  >
                    {loading ? "…" : k.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{k.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Trend */}
      <Card>
        <CardHeader>
          <CardTitle>{t(lang, "overview.trend")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ScoreTrendChart data={trend} />
        </CardContent>
      </Card>

      {/* Recent calls */}
      <Card>
        <CardHeader>
          <CardTitle>{t(lang, "overview.recent")}</CardTitle>
        </CardHeader>
        <CardContent>
          {recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {t(lang, "overview.noData")}
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t(lang, "targets.brand")}</TableHead>
                  <TableHead>{t(lang, "nav.scenarios")}</TableHead>
                  <TableHead>{t(lang, "call.audit")}</TableHead>
                  <TableHead className="text-right">
                    {t(lang, "overview.recent")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((c) => {
                  const score = c.audits?.[0]?.overall_score;
                  return (
                    <TableRow key={c.id}>
                      <TableCell>
                        <Link
                          href={`/calls/${c.id}`}
                          className="font-medium hover:text-accent hover:underline"
                        >
                          {c.target?.brand ?? "—"}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {c.scenario?.name ?? "—"}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={c.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={"font-semibold " + scoreColor(score)}>
                          {score ?? "—"}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
