"use client";

import * as React from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/status-badge";
import type { Call } from "@/lib/types";
import { CalendarClock, ChevronRight } from "lucide-react";

type Row = Omit<Call, "target" | "scenario" | "audit"> & {
  target: { brand: string; phone_e164: string } | null;
  scenario: { name: string } | null;
};

const PENDING = ["scheduled", "queued", "in-progress"];

export default function SchedulePage() {
  const { lang } = useLang();
  const [rows, setRows] = React.useState<Row[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");

  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    (async () => {
      try {
        const { data, error } = await supabase
          .from("calls")
          .select("*, target:targets(brand, phone_e164), scenario:scenarios(name)")
          .in("status", PENDING)
          .order("scheduled_at", { ascending: true })
          .limit(100);
        if (error) throw error;
        const list = (data as Row[]) ?? [];
        setRows(list);
        setState(list.length === 0 ? "empty" : "ready");
      } catch {
        setState("error");
      }
    })();
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>
          {t(lang, "schedule.title")}
        </h2>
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
            title={t(lang, "schedule.empty.title")}
            description={t(lang, "schedule.empty.desc")}
          />
        </Panel>
      ) : (
        <Panel
          title={lang === "tr" ? "Yaklaşan aramalar" : "Upcoming calls"}
          description={lang === "tr" ? "Zamanlanmış ve devam eden gizli müşteri aramaları" : "Scheduled and in-flight mystery-shopper calls"}
          bodyClassName="px-0"
        >
          <div className="flex flex-col">
            {rows.map((c, i) => (
              <Link
                key={c.id}
                href={`/app/calls/${c.id}`}
                className="grid items-center gap-3 transition-colors hover:bg-muted"
                style={{
                  gridTemplateColumns: "1fr 150px 160px 100px 24px",
                  padding: "14px 20px",
                  borderTop: i ? "1px solid var(--border)" : "none",
                }}
              >
                <div className="min-w-0">
                  <div className="truncate" style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
                    {c.target?.brand ?? "—"}
                  </div>
                  <div className="truncate" style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                    {c.scenario?.name ?? "—"}
                  </div>
                </div>
                <span
                  className="truncate"
                  style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted-foreground)" }}
                >
                  {c.target?.phone_e164 ?? "—"}
                </span>
                <span
                  style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted-foreground)" }}
                >
                  {formatDate(c.scheduled_at ?? c.created_at, lang === "tr" ? "tr-TR" : "en-US")}
                </span>
                <StatusBadge status={c.status} />
                <ChevronRight size={16} color="var(--muted-foreground)" />
              </Link>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
