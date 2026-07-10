"use client";

import * as React from "react";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import { CalendarClock, RefreshCw, Mail } from "lucide-react";

interface Booking {
  uid: string;
  start: string;
  status: string;
  title: string | null;
  attendeeName: string | null;
  attendeeEmail: string | null;
}

const TONE: Record<string, "success" | "warning" | "neutral" | "outline"> = {
  accepted: "success",
  pending: "warning",
  cancelled: "neutral",
  rejected: "neutral",
};

export default function BookingsPage() {
  const { lang } = useLang();
  const [rows, setRows] = React.useState<Booking[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");

  const load = React.useCallback(async () => {
    setState("loading");
    try {
      const res = await fetch("/api/bookings");
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "error");
      const list = (j.bookings as Booking[]) ?? [];
      setRows(list);
      setState(list.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const title = lang === "tr" ? "Randevular" : "Appointments";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>{title}</h2>
          <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
            {lang === "tr"
              ? "Sesli ajanın (Eda) telefon üzerinden oluşturduğu randevular — Cal.com'dan canlı."
              : "Appointments booked by the voice agent (Eda) over the phone — live from Cal.com."}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={load}>
          <RefreshCw size={14} /> {lang === "tr" ? "Yenile" : "Refresh"}
        </Button>
      </div>

      {state === "loading" ? (
        <SkeletonCard lines={6} />
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<CalendarClock size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<CalendarClock size={26} />}
            title={lang === "tr" ? "Henüz randevu yok" : "No appointments yet"}
            description={
              lang === "tr"
                ? "Eda telefon üzerinden randevu oluşturdukça burada listelenir."
                : "As Eda books appointments over the phone, they appear here."
            }
          />
        </Panel>
      ) : (
        <Panel bodyClassName="px-0">
          <div className="flex flex-col">
            <div
              className="grid px-5 py-2"
              style={{
                gridTemplateColumns: "1fr 1.4fr 170px 110px",
                font: "var(--text-caption)",
                color: "var(--muted-foreground)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <span>{lang === "tr" ? "Kişi" : "Attendee"}</span>
              <span>E-posta</span>
              <span>{lang === "tr" ? "Tarih & saat" : "Date & time"}</span>
              <span>{lang === "tr" ? "Durum" : "Status"}</span>
            </div>
            {rows.map((b) => (
              <div
                key={b.uid}
                className="grid items-center px-5"
                style={{
                  gridTemplateColumns: "1fr 1.4fr 170px 110px",
                  padding: "12px 20px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                  {b.attendeeName || "—"}
                </span>
                <a
                  href={b.attendeeEmail ? `mailto:${b.attendeeEmail}` : undefined}
                  className="inline-flex items-center gap-1.5 truncate"
                  style={{ fontSize: 13, color: "var(--primary)" }}
                >
                  {b.attendeeEmail && <Mail size={13} />} {b.attendeeEmail || "—"}
                </a>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--muted-foreground)" }}>
                  {b.start ? formatDate(b.start, lang === "tr" ? "tr-TR" : "en-US") : "—"}
                </span>
                <span>
                  <Badge tone={TONE[b.status] ?? "outline"} dot>
                    {b.status}
                  </Badge>
                </span>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
