"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate, formatDuration, scoreText } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MessagesSquare, Flag } from "lucide-react";

interface Row {
  id: string;
  source: string;
  conversation_id: string | null;
  duration_sec: number | null;
  overall_score: number | null;
  csat: number | null;
  summary: string | null;
  red_flags: string[] | null;
  topics: string[] | null;
  transcript: string | null;
  created_at: string;
}

export default function ConversationsPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [rows, setRows] = React.useState<Row[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");
  const [open, setOpen] = React.useState<Row | null>(null);

  React.useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from("conversation_transcripts")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(300);
        if (error) throw error;
        const list = (data as Row[]) ?? [];
        setRows(list);
        setState(list.length === 0 ? "empty" : "ready");
      } catch {
        setState("error");
      }
    })();
  }, [supabase]);

  const title = lang === "tr" ? "Konuşmalar" : "Conversations";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>{title}</h2>
        <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
          {lang === "tr"
            ? "ElevenLabs ve Vapi aramalarından çıkarılan transkriptler, skorlar ve özetler — tek yerde."
            : "Transcripts, scores and summaries extracted from ElevenLabs & Vapi calls — unified."}
        </p>
      </div>

      {state === "loading" ? (
        <SkeletonCard lines={6} />
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<MessagesSquare size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<MessagesSquare size={26} />}
            title={lang === "tr" ? "Henüz konuşma yok" : "No conversations yet"}
            description={
              lang === "tr"
                ? "Gerçek aramalar tamamlandıkça (ElevenLabs / Vapi) transkript + skor burada listelenir."
                : "As real calls complete, transcripts and scores appear here."
            }
          />
        </Panel>
      ) : (
        <Panel bodyClassName="px-0">
          <div className="flex flex-col">
            <div
              className="grid px-5 py-2"
              style={{
                gridTemplateColumns: "90px 70px 60px 1fr 130px",
                font: "var(--text-caption)",
                color: "var(--muted-foreground)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <span>{lang === "tr" ? "Kaynak" : "Source"}</span>
              <span>{lang === "tr" ? "Skor" : "Score"}</span>
              <span>CSAT</span>
              <span>{lang === "tr" ? "Özet" : "Summary"}</span>
              <span>{lang === "tr" ? "Tarih" : "Date"}</span>
            </div>
            {rows.map((r) => (
              <button
                key={r.id}
                onClick={() => setOpen(r)}
                className="grid items-center px-5 text-left transition-colors hover:bg-muted"
                style={{
                  gridTemplateColumns: "90px 70px 60px 1fr 130px",
                  padding: "12px 20px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span>
                  <Badge tone="outline">{r.source}</Badge>
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 15,
                    fontWeight: 600,
                    color: r.overall_score != null ? scoreText(r.overall_score) : "var(--muted-foreground)",
                  }}
                >
                  {r.overall_score ?? "—"}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted-foreground)" }}>
                  {r.csat != null ? `${r.csat}/5` : "—"}
                </span>
                <span className="truncate" style={{ fontSize: 13, color: "var(--foreground)" }}>
                  {r.summary || "—"}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted-foreground)" }}>
                  {formatDate(r.created_at, lang === "tr" ? "tr-TR" : "en-US")}
                </span>
              </button>
            ))}
          </div>
        </Panel>
      )}

      {/* Detail dialog */}
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Badge tone="outline">{open?.source}</Badge>
              {open?.overall_score != null && (
                <span style={{ fontFamily: "var(--font-mono)", color: scoreText(open.overall_score) }}>
                  {open.overall_score}/100
                </span>
              )}
              {open?.duration_sec != null && (
                <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                  {formatDuration(open.duration_sec)}
                </span>
              )}
            </DialogTitle>
          </DialogHeader>
          {open && (
            <div className="grid gap-4 py-2">
              {open.summary && (
                <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)", lineHeight: 1.5 }}>
                  {open.summary}
                </p>
              )}
              {Array.isArray(open.red_flags) && open.red_flags.length > 0 && (
                <div className="flex flex-col gap-2">
                  {open.red_flags.map((f, i) => (
                    <div key={i} className="flex gap-2.5" style={{ padding: 10, background: "var(--hl-flag)", borderRadius: "var(--radius-md)" }}>
                      <Flag size={15} color="var(--warning)" className="mt-0.5 flex-none" />
                      <span style={{ font: "var(--text-body)", color: "var(--foreground)" }}>{f}</span>
                    </div>
                  ))}
                </div>
              )}
              {Array.isArray(open.topics) && open.topics.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {open.topics.map((tp, i) => (
                    <Badge key={i} tone="neutral">{tp}</Badge>
                  ))}
                </div>
              )}
              <div
                style={{
                  maxHeight: 340,
                  overflow: "auto",
                  whiteSpace: "pre-wrap",
                  fontFamily: "var(--font-mono)",
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  color: "var(--foreground)",
                  background: "var(--muted)",
                  borderRadius: "var(--radius-md)",
                  padding: 14,
                }}
              >
                {open.transcript || "—"}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
