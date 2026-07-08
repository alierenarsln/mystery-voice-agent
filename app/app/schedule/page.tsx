"use client";

import * as React from "react";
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
import { CalendarClock, Plus, Pencil, Trash2, Phone } from "lucide-react";
import Link from "next/link";

type Row = Omit<Call, "target" | "scenario" | "audit"> & {
  target: { brand: string; phone_e164: string } | null;
  scenario: { name: string } | null;
};
type Target = { id: string; brand: string; phone_e164: string };

const PENDING = ["scheduled", "queued", "in-progress"];

function defaultWhen(): string {
  const d = new Date(Date.now() + 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function toLocalInput(iso: string | null): string {
  if (!iso) return defaultWhen();
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function SchedulePage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [rows, setRows] = React.useState<Row[]>([]);
  const [targets, setTargets] = React.useState<Target[]>([]);
  const [scenarios, setScenarios] = React.useState<{ id: string; name: string }[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");

  const [open, setOpen] = React.useState(false);
  const [editId, setEditId] = React.useState<string | null>(null);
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
        supabase.from("targets").select("id, brand, phone_e164").eq("active", true).order("brand"),
        supabase.from("scenarios").select("id, name").order("name"),
      ]);
      if (callsRes.error) throw callsRes.error;
      setRows((callsRes.data as Row[]) ?? []);
      setTargets((tRes.data as Target[]) ?? []);
      setScenarios((sRes.data as { id: string; name: string }[]) ?? []);
      setState(((callsRes.data as Row[]) ?? []).length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  const canSchedule = targets.length > 0 && scenarios.length > 0;
  const selectedTarget = targets.find((tg) => tg.id === targetId);

  function openNew() {
    setEditId(null);
    setTargetId(targets[0]?.id ?? "");
    setScenarioId(scenarios[0]?.id ?? "");
    setWhen(defaultWhen());
    setError("");
    setOpen(true);
  }
  function openEdit(c: Row) {
    setEditId(c.id);
    setTargetId(c.target_id ?? "");
    setScenarioId(c.scenario_id ?? "");
    setWhen(toLocalInput(c.scheduled_at));
    setError("");
    setOpen(true);
  }

  async function save() {
    setSaving(true);
    setError("");
    try {
      const payload = { target_id: targetId, scenario_id: scenarioId, scheduled_at: new Date(when).toISOString() };
      const res = editId
        ? await fetch(`/api/calls/${editId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
        : await fetch("/api/calls/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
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

  async function cancel(c: Row) {
    if (!confirm(lang === "tr" ? "Planlanan aramayı iptal et?" : "Cancel this scheduled call?")) return;
    const res = await fetch(`/api/calls/${c.id}`, { method: "DELETE" });
    if (res.ok) load();
  }

  const header = (
    <div className="flex items-end justify-between gap-3">
      <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
        {lang === "tr"
          ? "Gizli müşteri aramalarını ileri bir tarihe planla, düzenle veya iptal et."
          : "Schedule, edit or cancel mystery-shopper calls."}
      </p>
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
            description={lang === "tr" ? "Zamanlama için en az bir aktif hedef ve bir senaryo gerekiyor." : "You need at least one active target and one scenario."}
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
              action={<Button onClick={openNew}><Plus size={15} /> {lang === "tr" ? "Zamanlayıcı kur" : "Schedule call"}</Button>}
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
            {rows.map((c, i) => {
              const editable = c.status === "scheduled" || c.status === "queued";
              return (
                <div
                  key={c.id}
                  className="grid items-center gap-3"
                  style={{
                    gridTemplateColumns: "1fr 150px 150px 100px 88px",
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
                  <span className="truncate inline-flex items-center gap-1.5" style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted-foreground)" }}>
                    <Phone size={13} /> {c.target?.phone_e164 ?? "—"}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted-foreground)" }}>
                    {formatDate(c.scheduled_at ?? c.created_at, lang === "tr" ? "tr-TR" : "en-US")}
                  </span>
                  <StatusBadge status={c.status} />
                  <span className="flex justify-end gap-1">
                    {editable && (
                      <>
                        <Button variant="ghost" size="icon" onClick={() => openEdit(c)} aria-label={t(lang, "common.edit")}>
                          <Pencil size={15} />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => cancel(c)} aria-label={t(lang, "common.delete")}>
                          <Trash2 size={15} color="var(--destructive)" />
                        </Button>
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </Panel>
      )}

      {/* Scheduler dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editId ? (lang === "tr" ? "Zamanlamayı düzenle" : "Edit schedule") : lang === "tr" ? "Zamanlayıcı kur" : "Schedule a call"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label>{lang === "tr" ? "Hedef (aranacak numara)" : "Target (number to call)"}</Label>
              <Select value={targetId} onChange={(e) => setTargetId(e.target.value)}>
                {targets.map((tg) => (
                  <option key={tg.id} value={tg.id}>{tg.brand} — {tg.phone_e164}</option>
                ))}
              </Select>
              {selectedTarget && (
                <span className="inline-flex items-center gap-1.5" style={{ font: "var(--text-caption)", color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>
                  <Phone size={12} /> {selectedTarget.phone_e164}
                </span>
              )}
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
              {saving ? t(lang, "common.loading") : editId ? t(lang, "common.save") : lang === "tr" ? "Planla" : "Schedule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
