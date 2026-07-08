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
import { PhoneIncoming, Phone, Copy, Check } from "lucide-react";

interface CallbackRow {
  id: string;
  name: string | null;
  phone: string;
  note: string | null;
  source: string | null;
  status: "pending" | "called" | "done" | "spam";
  created_at: string;
}

const STATUS_TONE = {
  pending: "warning",
  called: "neutral",
  done: "success",
  spam: "neutral",
} as const;

export default function CallbacksPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [rows, setRows] = React.useState<CallbackRow[]>([]);
  const [org, setOrg] = React.useState<string>("");
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");
  const [copied, setCopied] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const [cbRes, orgRes] = await Promise.all([
        supabase
          .from("callback_requests")
          .select("id, name, phone, note, source, status, created_at")
          .order("created_at", { ascending: false })
          .limit(200),
        supabase.from("agents").select("org_id").limit(1).maybeSingle(),
      ]);
      if (cbRes.error) throw cbRes.error;
      const list = (cbRes.data as CallbackRow[]) ?? [];
      setRows(list);
      setOrg((orgRes.data?.org_id as string) ?? "");
      setState(list.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  async function setStatus(id: string, status: CallbackRow["status"]) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    await supabase.from("callback_requests").update({ status }).eq("id", id);
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const snippet = `<iframe src="${origin}/embed/callback?org=${org}" style="border:0;width:100%;max-width:420px;height:420px" title="Geri Arama"></iframe>`;

  const title = lang === "tr" ? "Geri-Aramalar" : "Callbacks";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>{title}</h2>
        <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
          {lang === "tr"
            ? "Web sitenize gömdüğünüz Geri-Arama widget'ından gelen talepler."
            : "Requests captured by the Callback widget embedded on your site."}
        </p>
      </div>

      {/* Embed snippet */}
      <Panel
        title={lang === "tr" ? "Widget'ı sitene ekle" : "Embed the widget"}
        description={
          lang === "tr"
            ? "Bu kodu web sitenin HTML'ine yapıştır; ziyaretçiler numara bırakınca burada listelenir."
            : "Paste this into your site's HTML; visitor requests appear below."
        }
      >
        <div className="flex flex-col gap-3">
          <pre
            className="overflow-x-auto rounded-md p-3"
            style={{
              background: "var(--muted)",
              fontFamily: "var(--font-mono)",
              fontSize: 12.5,
              color: "var(--foreground)",
              lineHeight: 1.5,
            }}
          >
            {snippet}
          </pre>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(snippet);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1.5 self-start rounded-md px-3 py-1.5 text-sm"
            style={{ border: "1px solid var(--border)", color: "var(--foreground)" }}
          >
            {copied ? <Check size={15} color="var(--success)" /> : <Copy size={15} />}
            {copied ? (lang === "tr" ? "Kopyalandı" : "Copied") : lang === "tr" ? "Kodu kopyala" : "Copy code"}
          </button>
        </div>
      </Panel>

      {state === "loading" ? (
        <SkeletonCard lines={5} />
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<Phone size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<PhoneIncoming size={26} />}
            title={lang === "tr" ? "Henüz talep yok" : "No requests yet"}
            description={
              lang === "tr"
                ? "Widget'ı sitene ekledikten sonra gelen geri-arama talepleri burada görünür."
                : "Once the widget is on your site, callback requests appear here."
            }
          />
        </Panel>
      ) : (
        <Panel bodyClassName="px-0">
          <div className="flex flex-col">
            <div
              className="grid px-5 py-2"
              style={{
                gridTemplateColumns: "1.1fr 1fr 1.4fr 130px 120px",
                font: "var(--text-caption)",
                color: "var(--muted-foreground)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <span>{lang === "tr" ? "Ad" : "Name"}</span>
              <span>{lang === "tr" ? "Telefon" : "Phone"}</span>
              <span>{lang === "tr" ? "Not" : "Note"}</span>
              <span>{lang === "tr" ? "Tarih" : "Date"}</span>
              <span>{lang === "tr" ? "Durum" : "Status"}</span>
            </div>
            {rows.map((r) => (
              <div
                key={r.id}
                className="grid items-center px-5"
                style={{
                  gridTemplateColumns: "1.1fr 1fr 1.4fr 130px 120px",
                  padding: "12px 20px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                  {r.name || "—"}
                </span>
                <a
                  href={`tel:${r.phone}`}
                  className="inline-flex items-center gap-1.5"
                  style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--primary)" }}
                >
                  <Phone size={13} /> {r.phone}
                </a>
                <span className="truncate" style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                  {r.note || "—"}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted-foreground)" }}>
                  {formatDate(r.created_at, lang === "tr" ? "tr-TR" : "en-US")}
                </span>
                <span className="flex items-center gap-2">
                  <Badge tone={STATUS_TONE[r.status]} dot>
                    {r.status}
                  </Badge>
                  <Select
                    value={r.status}
                    onChange={(e) => setStatus(r.id, e.target.value as CallbackRow["status"])}
                    style={{ height: 28, padding: "0 6px", fontSize: 12 }}
                  >
                    <option value="pending">pending</option>
                    <option value="called">called</option>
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
