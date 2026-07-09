"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import { Sparkles, Mail, Phone } from "lucide-react";

interface DemoRow {
  id: string;
  name: string | null;
  email: string;
  company: string | null;
  phone: string | null;
  message: string | null;
  status: "new" | "contacted" | "done" | "spam";
  created_at: string;
}

const TONE = { new: "warning", contacted: "neutral", done: "success", spam: "neutral" } as const;

export default function DemosPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [rows, setRows] = React.useState<DemoRow[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");

  const load = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("demo_requests")
        .select("id, name, email, company, phone, message, status, created_at")
        .order("created_at", { ascending: false })
        .limit(300);
      if (error) throw error;
      const list = (data as DemoRow[]) ?? [];
      setRows(list);
      setState(list.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  async function setStatus(id: string, status: DemoRow["status"]) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    await supabase.from("demo_requests").update({ status }).eq("id", id);
  }

  const title = lang === "tr" ? "Demo Talepleri" : "Demo Requests";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>{title}</h2>
        <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
          {lang === "tr"
            ? "Landing'deki \"Demo İste\" formundan gelen talepler."
            : "Requests from the \"Request a demo\" form on the landing page."}
        </p>
      </div>

      {state === "loading" ? (
        <SkeletonCard lines={6} />
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<Sparkles size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<Sparkles size={26} />}
            title={lang === "tr" ? "Henüz demo talebi yok" : "No demo requests yet"}
            description={
              lang === "tr"
                ? "Ziyaretçiler landing'deki Demo İste formunu doldurdukça burada listelenir."
                : "As visitors submit the demo form on the landing page, they appear here."
            }
          />
        </Panel>
      ) : (
        <Panel bodyClassName="px-0">
          <div className="flex flex-col">
            <div
              className="grid px-5 py-2"
              style={{
                gridTemplateColumns: "1fr 1.3fr 1fr 1.2fr 120px 120px",
                font: "var(--text-caption)",
                color: "var(--muted-foreground)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <span>{lang === "tr" ? "Ad" : "Name"}</span>
              <span>E-posta</span>
              <span>{lang === "tr" ? "Şirket" : "Company"}</span>
              <span>{lang === "tr" ? "Mesaj" : "Message"}</span>
              <span>{lang === "tr" ? "Tarih" : "Date"}</span>
              <span>{lang === "tr" ? "Durum" : "Status"}</span>
            </div>
            {rows.map((r) => (
              <div
                key={r.id}
                className="grid items-center px-5"
                style={{
                  gridTemplateColumns: "1fr 1.3fr 1fr 1.2fr 120px 120px",
                  padding: "12px 20px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ font: "var(--text-label)", color: "var(--foreground)" }}>{r.name || "—"}</span>
                <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1.5 truncate" style={{ fontSize: 13, color: "var(--primary)" }}>
                  <Mail size={13} /> {r.email}
                </a>
                <span className="truncate" style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{r.company || "—"}</span>
                <span className="truncate" style={{ fontSize: 13, color: "var(--muted-foreground)" }} title={r.message ?? ""}>
                  {r.phone ? (<span className="inline-flex items-center gap-1"><Phone size={12} />{r.phone} · </span>) : null}
                  {r.message || "—"}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted-foreground)" }}>
                  {formatDate(r.created_at, lang === "tr" ? "tr-TR" : "en-US")}
                </span>
                <span className="flex items-center gap-2">
                  <Badge tone={TONE[r.status]} dot>{r.status}</Badge>
                  <Select value={r.status} onChange={(e) => setStatus(r.id, e.target.value as DemoRow["status"])} style={{ height: 28, padding: "0 6px", fontSize: 12 }}>
                    <option value="new">new</option>
                    <option value="contacted">contacted</option>
                    <option value="done">done</option>
                    <option value="spam">spam</option>
                  </Select>
                </span>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
