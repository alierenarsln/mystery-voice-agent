"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t, RUBRIC_LABELS } from "@/lib/i18n";
import { formatDate, formatDuration, scoreColor, scoreBg } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { cn } from "@/lib/utils";
import type { Call, Audit, Scenario, Target, RubricKey } from "@/lib/types";
import { RUBRIC_KEYS } from "@/lib/types";
import {
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  Clock,
  DollarSign,
} from "lucide-react";

type FullCall = Omit<Call, "target" | "scenario" | "audit"> & {
  target: Target | null;
  scenario: Scenario | null;
  audits: Audit[] | null;
};

interface Line {
  speaker: "agent" | "rep";
  text: string;
}

function parseTranscript(transcript: string): Line[] {
  return transcript
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const m = line.match(/^([A-Za-zÇĞİÖŞÜçğıöşü]+)\s*:\s*(.*)$/);
      const who = (m?.[1] ?? "").toLowerCase();
      const text = m ? m[2] : line;
      const agentSpeakers = ["ai", "assistant", "bot", "agent"];
      const speaker: Line["speaker"] = agentSpeakers.includes(who)
        ? "agent"
        : "rep";
      return { speaker, text };
    });
}

export default function CallDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { lang } = useLang();
  const [call, setCall] = React.useState<FullCall | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    (async () => {
      const { data } = await supabase
        .from("calls")
        .select("*, target:targets(*), scenario:scenarios(*), audits(*)")
        .eq("id", id)
        .maybeSingle();
      setCall(data as FullCall | null);
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return <p className="text-sm text-muted-foreground">{t(lang, "common.loading")}</p>;
  }
  if (!call) {
    return <p className="text-sm text-muted-foreground">404</p>;
  }

  const audit = call.audits?.[0] ?? null;
  const lines = call.transcript ? parseTranscript(call.transcript) : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-primary dark:text-foreground">
            {call.target?.brand ?? "—"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {call.scenario?.name} · {formatDate(call.created_at, lang === "tr" ? "tr-TR" : "en-US")}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <StatusBadge status={call.status} />
          {audit && (
            <div className="text-right">
              <div className={cn("text-3xl font-bold", scoreColor(audit.overall_score))}>
                {audit.overall_score}
              </div>
              <div className="text-xs text-muted-foreground">/ 100</div>
            </div>
          )}
        </div>
      </div>

      {/* Meta chips */}
      <div className="flex flex-wrap gap-3 text-sm">
        <Badge variant="outline" className="gap-1.5 py-1">
          <Clock className="h-3.5 w-3.5" />
          {formatDuration(call.duration_sec)}
        </Badge>
        {call.cost != null && (
          <Badge variant="outline" className="gap-1.5 py-1">
            <DollarSign className="h-3.5 w-3.5" />${Number(call.cost).toFixed(3)}
          </Badge>
        )}
        {call.target?.phone_e164 && (
          <Badge variant="outline" className="py-1 font-mono">
            {call.target.phone_e164}
          </Badge>
        )}
      </div>

      {/* Recording */}
      {call.recording_url && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t(lang, "call.recording")}</CardTitle>
          </CardHeader>
          <CardContent>
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <audio controls src={call.recording_url} className="w-full">
              <track kind="captions" />
            </audio>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Transcript */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-base">{t(lang, "call.transcript")}</CardTitle>
          </CardHeader>
          <CardContent>
            {lines.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">—</p>
            ) : (
              <div className="space-y-3">
                {lines.map((line, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex",
                      line.speaker === "agent" ? "justify-start" : "justify-end"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-2 text-sm",
                        line.speaker === "agent"
                          ? "rounded-tl-sm bg-accent/10 text-foreground"
                          : "rounded-tr-sm bg-emerald-500/10 text-foreground"
                      )}
                    >
                      <div
                        className={cn(
                          "mb-0.5 text-[10px] font-semibold uppercase tracking-wide",
                          line.speaker === "agent"
                            ? "text-accent"
                            : "text-emerald-600 dark:text-emerald-400"
                        )}
                      >
                        {line.speaker === "agent"
                          ? t(lang, "common.agent")
                          : t(lang, "common.rep")}
                      </div>
                      {line.text}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Audit panel */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t(lang, "call.audit")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!audit ? (
                <p className="text-sm text-muted-foreground">
                  {t(lang, "overview.noData")}
                </p>
              ) : (
                <>
                  {audit.summary && (
                    <p className="text-sm text-muted-foreground">{audit.summary}</p>
                  )}
                  {/* Rubric bars */}
                  <div className="space-y-2.5">
                    {RUBRIC_KEYS.map((key: RubricKey) => {
                      const val = audit.scores?.[key] ?? 0;
                      return (
                        <div key={key}>
                          <div className="mb-1 flex justify-between text-xs">
                            <span>{RUBRIC_LABELS[key]?.[lang] ?? key}</span>
                            <span className={cn("font-medium", scoreColor(val))}>
                              {val}
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                            <div
                              className={cn("h-full rounded-full", scoreBg(val))}
                              style={{ width: `${val}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {audit && (
            <>
              {audit.strengths && (
                <Card>
                  <CardContent className="space-y-1 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      <ThumbsUp className="h-4 w-4" />
                      {t(lang, "call.strengths")}
                    </div>
                    <p className="text-sm text-muted-foreground">{audit.strengths}</p>
                  </CardContent>
                </Card>
              )}
              {audit.weaknesses && (
                <Card>
                  <CardContent className="space-y-1 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                      <ThumbsDown className="h-4 w-4" />
                      {t(lang, "call.weaknesses")}
                    </div>
                    <p className="text-sm text-muted-foreground">{audit.weaknesses}</p>
                  </CardContent>
                </Card>
              )}
              {Array.isArray(audit.red_flags) && audit.red_flags.length > 0 && (
                <Card className="border-destructive/40">
                  <CardContent className="space-y-2 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      {t(lang, "call.redFlags")}
                    </div>
                    <ul className="space-y-1">
                      {audit.red_flags.map((flag, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-destructive">•</span>
                          {flag}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
