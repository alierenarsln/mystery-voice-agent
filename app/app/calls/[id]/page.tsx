"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t, RUBRIC_LABELS } from "@/lib/i18n";
import { formatDate, formatDuration, scoreText, scoreFill, verdictFor } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScoreCircle } from "@/components/ui/score-circle";
import { WaveformPlayer } from "@/components/ui/waveform-player";
import { Transcript, type TranscriptLine } from "@/components/ui/transcript";
import { StateView } from "@/components/ui/state-view";
import { RUBRIC_KEYS } from "@/lib/types";
import type { Call, Audit, Scenario, Target, RubricKey } from "@/lib/types";
import {
  ArrowLeft,
  FileAudio,
  TriangleAlert,
  Flag,
  DollarSign,
  Clock,
} from "lucide-react";

type FullCall = Omit<Call, "target" | "scenario" | "audit"> & {
  target: Target | null;
  scenario: Scenario | null;
  audits: Audit[] | null;
};

// The AI plays the mystery shopper (customer); the human is the sales rep.
// Handle both the Vapi convention (AI:/Assistant: vs User:) and Turkish/English
// transcripts (Müşteri:/Customer: vs Temsilci:/Rep:).
const SHOPPER_SPEAKERS = new Set([
  "ai",
  "assistant",
  "bot",
  "shopper",
  "müşteri",
  "musteri",
  "customer",
  "caller",
]);

function parseTranscript(transcript: string): TranscriptLine[] {
  const lines = transcript
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  // Detect whether the transcript labels speakers at all. If a line has no
  // "Speaker:" prefix, alternate roles starting from the shopper (AI dialed).
  let sawLabel = false;
  let last: TranscriptLine["role"] = "rep";

  return lines.map((line) => {
    const m = line.match(/^([A-Za-zÇĞİÖŞÜçğıöşü ]+?)\s*:\s*(.*)$/);
    if (m && m[2] !== undefined) {
      sawLabel = true;
      const who = m[1].trim().toLowerCase();
      const role: TranscriptLine["role"] = SHOPPER_SPEAKERS.has(who) ? "shopper" : "rep";
      last = role;
      return { role, text: m[2] };
    }
    // No label: if the transcript uses labels elsewhere, attribute to the last
    // speaker (continuation); otherwise alternate.
    const role: TranscriptLine["role"] = sawLabel ? last : last === "rep" ? "shopper" : "rep";
    last = role;
    return { role, text: line };
  });
}

export default function CallDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { lang } = useLang();
  const [call, setCall] = React.useState<FullCall | null>(null);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");
  const [active, setActive] = React.useState(-1);

  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    (async () => {
      try {
        const { data, error } = await supabase
          .from("calls")
          .select("*, target:targets(*), scenario:scenarios(*), audits(*)")
          .eq("id", id)
          .maybeSingle();
        if (error) throw error;
        if (!data) return setState("empty");
        setCall(data as FullCall);
        setState("ready");
      } catch {
        setState("error");
      }
    })();
  }, [id]);

  const backBar = (
    <Button variant="ghost" size="sm" onClick={() => router.back()}>
      <ArrowLeft size={16} /> {lang === "tr" ? "Geri" : "Back"}
    </Button>
  );

  if (state === "loading") {
    return (
      <div className="flex flex-col gap-4">
        {backBar}
        <Panel>
          <StateView
            tone="processing"
            title={t(lang, "audit.processing")}
            description={t(lang, "audit.processing.desc")}
          />
        </Panel>
      </div>
    );
  }
  if (state === "empty") {
    return (
      <div className="flex flex-col gap-4">
        {backBar}
        <Panel>
          <StateView
            tone="empty"
            icon={<FileAudio size={26} />}
            title={lang === "tr" ? "Arama bulunamadı" : "Call not found"}
            description={lang === "tr" ? "Bu kayıt silinmiş veya henüz işlenmemiş olabilir." : "This record may have been removed."}
          />
        </Panel>
      </div>
    );
  }
  if (state === "error" || !call) {
    return (
      <div className="flex flex-col gap-4">
        {backBar}
        <Panel>
          <StateView
            tone="error"
            icon={<TriangleAlert size={26} />}
            title={lang === "tr" ? "Kayıt yüklenemedi" : "Couldn't load record"}
          />
        </Panel>
      </div>
    );
  }

  const audit = call.audits?.[0] ?? null;
  const lines = call.transcript ? parseTranscript(call.transcript) : [];
  const v = verdictFor(audit?.overall_score);
  const rubricWeights = new Map(
    (call.scenario?.rubric ?? []).map((r) => [r.key, r.weight])
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-3">
        {backBar}
        <span
          style={{
            font: "var(--text-caption)",
            color: "var(--muted-foreground)",
            fontFamily: "var(--font-mono)",
          }}
        >
          {call.target?.brand ?? "—"} · {formatDate(call.created_at, lang === "tr" ? "tr-TR" : "en-US")}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-2 text-sm">
          <Badge tone="outline">
            <Clock size={13} /> {formatDuration(call.duration_sec)}
          </Badge>
          {call.cost != null && (
            <Badge tone="outline">
              <DollarSign size={13} /> ${Number(call.cost).toFixed(3)}
            </Badge>
          )}
          {call.target?.phone_e164 && (
            <Badge tone="outline">
              <span style={{ fontFamily: "var(--font-mono)" }}>{call.target.phone_e164}</span>
            </Badge>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        {/* Left: recording + transcript */}
        <div className="flex flex-col gap-4">
          <WaveformPlayer src={call.recording_url} />
          <Panel
            title={t(lang, "call.transcript")}
            description={lang === "tr" ? "AI müşteri (gri) vs temsilci (mavi)" : "AI shopper (grey) vs rep (blue)"}
          >
            {lines.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">—</p>
            ) : (
              <div style={{ maxHeight: 360, overflow: "auto", margin: "0 -8px" }}>
                <Transcript lines={lines} activeIndex={active} onLineClick={(i) => setActive(i)} />
              </div>
            )}
          </Panel>
        </div>

        {/* Right: score + criteria + note */}
        <div className="flex flex-col gap-4">
          <Panel>
            <div className="flex flex-col items-center gap-3">
              <ScoreCircle value={audit?.overall_score ?? 0} size={148} />
              <Badge tone={v.tone} dot>
                {v.label}
              </Badge>
              <div
                className="flex w-full justify-center gap-6 pt-2"
                style={{ borderTop: "1px solid var(--border)", marginTop: 4 }}
              >
                <div className="text-center">
                  <div style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                    {lang === "tr" ? "Senaryo" : "Scenario"}
                  </div>
                  <div style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                    {call.scenario?.name ?? "—"}
                  </div>
                </div>
                <div className="text-center">
                  <div style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                    {lang === "tr" ? "Hedef" : "Target"}
                  </div>
                  <div style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                    {call.target?.brand ?? "—"}
                  </div>
                </div>
              </div>
            </div>
          </Panel>

          {audit && (
            <Panel
              title={lang === "tr" ? "Kriter puanları" : "Criteria scores"}
              description={lang === "tr" ? "Ağırlıklı katkı" : "Weighted contribution"}
            >
              <div style={{ marginTop: -4 }}>
                {RUBRIC_KEYS.map((key: RubricKey) => {
                  const val = audit.scores?.[key] ?? 0;
                  const w = rubricWeights.get(key);
                  return (
                    <div
                      key={key}
                      className="flex flex-col gap-1.5"
                      style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}
                    >
                      <div className="flex items-center justify-between">
                        <span style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                          {RUBRIC_LABELS[key]?.[lang] ?? key}
                        </span>
                        <span className="flex items-center gap-2">
                          {w != null && (
                            <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                              {lang === "tr" ? "ağırlık" : "weight"} %{w}
                            </span>
                          )}
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 16,
                              fontWeight: 600,
                              color: scoreText(val),
                            }}
                          >
                            {val}
                          </span>
                        </span>
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: "var(--radius-full)",
                          background: "var(--muted)",
                          overflow: "hidden",
                        }}
                      >
                        <div style={{ width: `${val}%`, height: "100%", background: scoreFill(val) }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          )}

          {audit?.summary && (
            <Panel title={lang === "tr" ? "Denetçi özeti" : "Auditor summary"}>
              <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)", lineHeight: 1.5 }}>
                {audit.summary}
              </p>
            </Panel>
          )}

          {audit && Array.isArray(audit.red_flags) && audit.red_flags.length > 0 && (
            <Panel title={t(lang, "call.redFlags")}>
              <div className="flex flex-col gap-2">
                {audit.red_flags.map((flag, i) => (
                  <div
                    key={i}
                    className="flex gap-2.5"
                    style={{ padding: 12, background: "var(--hl-flag)", borderRadius: "var(--radius-md)" }}
                  >
                    <Flag size={16} color="var(--warning)" className="mt-0.5 flex-none" />
                    <span style={{ font: "var(--text-body)", color: "var(--foreground)", lineHeight: 1.5 }}>
                      {flag}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}
