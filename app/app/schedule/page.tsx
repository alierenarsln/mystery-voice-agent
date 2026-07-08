"use client";

import * as React from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/status-badge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Call } from "@/lib/types";
import { CalendarClock, ChevronRight, Plus } from "lucide-react";

type Row = Omit<Call, "target" | "scenario" | "audit"> & {
  target: { brand: string; phone_e164: string } | null;
  scenario: { name: string } | null;
};

const PENDING = ["scheduled", "queued", "in-progress"];

// Local datetime-local default: +1 hour, rounded, as "YYYY-MM-DDTHH:mm".
function defaultWhen(): string {
  const d = new Date(Date.now() + 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function SchedulePage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [rows, setRows] = React.useState<Row[]>([]);
  const [targets, setTargets] = React.useState<{ id: string; brand: string }[]>([]);
  const [scenarios, setScenarios] = React.useState<{ id: string; name: string }[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");

  const [open, setOpen] = React.useState(false);
  const [targetId, setTargetId] = React.useState("");
  const [scenarioId, setScenarioId] = React.useState("");
  const [when, setWhen] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState("");

  const load = React.useCallback(async () => {
    try {
      const [callsRes, tRes, sRes] = await Promise.all([
        supabase
          .from("calls")
          .select("*, target:targets(brand, phone_e164), scenario:scenarios(name)")
          .in("status", PENDING)
          .order("scheduled_at", { ascending: true })
          .limit(100),
        supabase.from("targets").select("id, brand").eq("active", true).order("brand"),
        supabase.from("scenarios").select("id, name").order("name"),
      ]);
      if (callsRes.error) throw callsRes.error;
      const list = (callsRes.data as Row[]) ?? [];
      setRows(list);
      setTargets((tRes.data as { id: string; brand: string }[]) ?? []);
      setScenarios((sRes.data as { id: string; name: string }[]) ?? []);
      setState(list.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setTargetId(targets[0]?.id ?? "");
    setScenarioId(scenarios[0]?.id ?? "");
    setWhen(defaultWhen());
    setError("");
    setOpen(true);
  }

  async function save() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/calls/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target_id: targetId, scenario_id: scenarioId, scheduled_at: new Date(when).toISOString() }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "hata");
      setOpen(false);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  const canSchedule = targets.length > 0 && scenarios.length > 0;

  const header = (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>
          {t(lang, "schedule.title")}
        </h2>
        <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
          {lang === "tr"
            ? "Gizli müşteri aramalarını ileri bir tarihe planla."
            : "Schedule mystery-shopper calls for a future time."}
        </p>
      </div>
      <Button onClick={openNew} disabled={!canSchedule}>
        <Plus size={16} /> {lang === "tr" ? "Zamanlayıcı kur" : "Schedule call"}
      </Button>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      {header}

      {!canSchedule && state !== "loading" && (
        <Panel>
          <StateView
            tone="empty"
            icon={<CalendarClock size={26} />}
            title={lang === "tr" ? "Önce hedef ve senaryo ekle" : "Add a target and scenario first"}
            description={
              lang === "tr"
                ? "Zamanlama yapabilmek için en az bir aktif hedef ve bir senaryo gerekiyor."
                : "You need at least one active target and one scenario to schedule."
            }
            action={
              <div className="flex gap-2">
                <Link href="/app/targets"><Button variant="outline" size="sm">{t(lang, "nav.targets")}</Button></Link>
                <Link href="/app/scenarios"><Button variant="outline" size="sm">{t(lang, "nav.scenarios")}</Button></Link>
              </div>
            }
          />
        </Panel>
      )}

      {state === "loading" ? (
        <SkeletonCard lines={6} />
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<CalendarClock size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        canSchedule && (
          <Panel>
            <StateView
              tone="empty"
              icon={<CalendarClock size={26} />}
              title={t(lang, "schedule.empty.title")}
              description={t(lang, "schedule.empty.desc")}
              action={
                <Button onClick={openNew}>
                  <Plus size={15} /> {lang === "tr" ? "Zamanlayıcı kur" : "Schedule call"}
                </Button>
              }
            />
          </Panel>
        )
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

      {/* Scheduler dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{lang === "tr" ? "Zamanlayıcı kur" : "Schedule a call"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label>{lang === "tr" ? "Hedef" : "Target"}</Label>
              <Select value={targetId} onChange={(e) => setTargetId(e.target.value)}>
                {targets.map((tg) => (
                  <option key={tg.id} value={tg.id}>{tg.brand}</option>
                ))}
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>{lang === "tr" ? "Senaryo" : "Scenario"}</Label>
              <Select value={scenarioId} onChange={(e) => setScenarioId(e.target.value)}>
                {scenarios.map((sc) => (
                  <option key={sc.id} value={sc.id}>{sc.name}</option>
                ))}
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>{lang === "tr" ? "Tarih & saat" : "Date & time"}</Label>
              <Input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
            </div>
            {error && <p className="text-sm" style={{ color: "var(--destructive)" }}>{error}</p>}
            <p style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
              {lang === "tr"
                ? "Not: Planlanan arama, telefon (Verimor SIP) bağlandığında otomatik yapılır."
                : "Note: the call is placed automatically once telephony (Verimor SIP) is connected."}
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>{t(lang, "common.cancel")}</Button>
            <Button onClick={save} disabled={saving || !targetId || !scenarioId || !when}>
              {saving ? t(lang, "common.loading") : lang === "tr" ? "Planla" : "Schedule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
