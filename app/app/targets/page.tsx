"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Target, Language } from "@/lib/types";
import { Plus, Pencil, Trash2, Phone, PhoneCall, Users } from "lucide-react";

const empty = {
  id: "",
  brand: "",
  website: "",
  phone_e164: "",
  department: "",
  language: "tr" as Language,
  monthly_calls: 3,
  active: true,
};
type Draft = typeof empty;

export default function TargetsPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [targets, setTargets] = React.useState<Target[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Draft>(empty);
  const [saving, setSaving] = React.useState(false);
  const [callers, setCallers] = React.useState<{ id: string; name: string }[]>([]);
  const [callerId, setCallerId] = React.useState("");
  const [callingId, setCallingId] = React.useState<string | null>(null);
  const [callMsg, setCallMsg] = React.useState("");
  const [batchRunning, setBatchRunning] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const [tRes, aRes] = await Promise.all([
        supabase.from("targets").select("*").order("brand", { ascending: true }).order("created_at", { ascending: true }),
        supabase.from("agents").select("id, name").not("elevenlabs_agent_id", "is", null).order("name"),
      ]);
      if (tRes.error) throw tRes.error;
      const rows = (tRes.data as Target[]) ?? [];
      setTargets(rows);
      const cs = (aRes.data as { id: string; name: string }[]) ?? [];
      setCallers(cs);
      setCallerId((prev) => prev || cs[0]?.id || "");
      setState(rows.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  async function callOne(target: Target): Promise<boolean> {
    if (!callerId) {
      setCallMsg(lang === "tr" ? "Önce arayan ajan seç (ElevenLabs bağlı bir ürün)." : "Pick a caller agent first.");
      return false;
    }
    setCallingId(target.id);
    setCallMsg("");
    try {
      const res = await fetch(`/api/agents/${callerId}/call`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to_number: target.phone_e164.replace(/\s/g, "") }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "hata");
      setCallMsg(`${target.brand} (${target.phone_e164}) aranıyor…`);
      return true;
    } catch (e) {
      setCallMsg(`${target.brand}: ${e instanceof Error ? e.message : "hata"}`);
      return false;
    } finally {
      setCallingId(null);
    }
  }

  async function callAll() {
    const active = targets.filter((t) => t.active);
    if (!active.length || !callerId) return;
    if (!confirm(`${active.length} ${lang === "tr" ? "aktif hedef sırayla aranacak. Devam?" : "active targets will be called. Continue?"}`)) return;
    setBatchRunning(true);
    for (const tg of active) {
      await callOne(tg);
      await new Promise((r) => setTimeout(r, 8000)); // aralarında 8sn
    }
    setBatchRunning(false);
    setCallMsg(lang === "tr" ? "Toplu arama tamamlandı." : "Batch calling done.");
  }

  React.useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setDraft(empty);
    setOpen(true);
  }
  function openEdit(target: Target) {
    setDraft({
      id: target.id,
      brand: target.brand,
      website: target.website ?? "",
      phone_e164: target.phone_e164,
      department: target.department ?? "",
      language: target.language,
      monthly_calls: target.monthly_calls,
      active: target.active,
    });
    setOpen(true);
  }
  async function save() {
    setSaving(true);
    const payload = {
      brand: draft.brand,
      website: draft.website || null,
      phone_e164: draft.phone_e164,
      department: draft.department || null,
      language: draft.language,
      monthly_calls: Number(draft.monthly_calls) || 0,
      active: draft.active,
    };
    if (draft.id) await supabase.from("targets").update(payload).eq("id", draft.id);
    else await supabase.from("targets").insert(payload);
    setSaving(false);
    setOpen(false);
    load();
  }
  async function remove(id: string) {
    if (!confirm(t(lang, "common.delete") + "?")) return;
    await supabase.from("targets").delete().eq("id", id);
    load();
  }

  const groups = targets.reduce<Record<string, Target[]>>((acc, tg) => {
    (acc[tg.brand] ??= []).push(tg);
    return acc;
  }, {});

  const header = (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>{t(lang, "targets.title")}</h2>
        <Button onClick={openNew}>
          <Plus size={16} /> {t(lang, "targets.new")}
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2 rounded-lg border p-3">
        <span style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>
          {lang === "tr" ? "Arayan ajan:" : "Caller agent:"}
        </span>
        {callers.length === 0 ? (
          <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
            {lang === "tr" ? "ElevenLabs bağlı ürün yok (Ürünler'den bağla)." : "No ElevenLabs-linked product."}
          </span>
        ) : (
          <>
            <Select value={callerId} onChange={(e) => setCallerId(e.target.value)} style={{ width: "auto", minWidth: 200 }}>
              {callers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Select>
            <Button variant="outline" size="sm" onClick={callAll} disabled={batchRunning || !callerId}>
              <PhoneCall size={14} /> {batchRunning ? (lang === "tr" ? "Aranıyor…" : "Calling…") : lang === "tr" ? "Tümünü sırayla ara" : "Call all"}
            </Button>
          </>
        )}
        {callMsg && (
          <span className="ml-auto" style={{ font: "var(--text-caption)", color: "var(--primary)" }}>{callMsg}</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      {header}

      {state === "loading" ? (
        <SkeletonCard lines={5} />
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<Users size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<Users size={26} />}
            title={t(lang, "targets.empty.title")}
            description={t(lang, "targets.empty.desc")}
            action={
              <Button onClick={openNew}>
                <Plus size={15} /> {t(lang, "targets.new")}
              </Button>
            }
          />
        </Panel>
      ) : (
        Object.entries(groups).map(([brand, items]) => (
          <Panel key={brand} title={<span className="flex items-center gap-2">{brand}<Badge tone="neutral">{items.length}</Badge></span>} bodyClassName="px-0">
            <div className="flex flex-col">
              <div
                className="grid px-5 py-2"
                style={{
                  gridTemplateColumns: "1.4fr 1fr 0.6fr 0.7fr 0.5fr 150px",
                  font: "var(--text-caption)",
                  color: "var(--muted-foreground)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span>{t(lang, "targets.phone")}</span>
                <span>{t(lang, "targets.department")}</span>
                <span>{t(lang, "targets.language")}</span>
                <span>{t(lang, "targets.monthly")}</span>
                <span>{t(lang, "targets.active")}</span>
                <span />
              </div>
              {items.map((tg) => (
                <div
                  key={tg.id}
                  className="grid items-center px-5"
                  style={{
                    gridTemplateColumns: "1.4fr 1fr 0.6fr 0.7fr 0.5fr 150px",
                    padding: "12px 20px",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--foreground)" }}
                  >
                    <Phone size={14} color="var(--muted-foreground)" />
                    {tg.phone_e164}
                  </span>
                  <span style={{ color: "var(--muted-foreground)", fontSize: 13 }}>
                    {tg.department ?? "—"}
                  </span>
                  <span>
                    <Badge tone="outline">{tg.language.toUpperCase()}</Badge>
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>{tg.monthly_calls}</span>
                  <span>
                    <Badge tone={tg.active ? "success" : "neutral"} dot>
                      {tg.active ? (lang === "tr" ? "Aktif" : "On") : (lang === "tr" ? "Pasif" : "Off")}
                    </Badge>
                  </span>
                  <span className="flex justify-end gap-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => callOne(tg)}
                      disabled={!callerId || callingId === tg.id || batchRunning}
                      title={lang === "tr" ? "Bu numarayı ara" : "Call this number"}
                    >
                      <PhoneCall size={14} /> {callingId === tg.id ? "…" : "Ara"}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => openEdit(tg)}>
                      <Pencil size={15} />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(tg.id)}>
                      <Trash2 size={15} color="var(--destructive)" />
                    </Button>
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        ))
      )}

      {/* Editor dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{draft.id ? t(lang, "common.edit") : t(lang, "targets.new")}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label>{t(lang, "targets.brand")}</Label>
              <Input value={draft.brand} onChange={(e) => setDraft({ ...draft, brand: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(lang, "targets.phone")} (E.164)</Label>
              <Input
                placeholder="+905321234567"
                value={draft.phone_e164}
                onChange={(e) => setDraft({ ...draft, phone_e164: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>{t(lang, "targets.department")}</Label>
                <Input value={draft.department} onChange={(e) => setDraft({ ...draft, department: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Website</Label>
                <Input value={draft.website} onChange={(e) => setDraft({ ...draft, website: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>{t(lang, "targets.language")}</Label>
                <Select
                  value={draft.language}
                  onChange={(e) => setDraft({ ...draft, language: e.target.value as Language })}
                >
                  <option value="tr">TR</option>
                  <option value="en">EN</option>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>{t(lang, "targets.monthly")}</Label>
                <Input
                  type="number"
                  min={0}
                  value={draft.monthly_calls}
                  onChange={(e) => setDraft({ ...draft, monthly_calls: Number(e.target.value) })}
                />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <Label>{t(lang, "targets.active")}</Label>
              <Switch checked={draft.active} onCheckedChange={(v) => setDraft({ ...draft, active: v })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t(lang, "common.cancel")}
            </Button>
            <Button onClick={save} disabled={saving || !draft.brand || !draft.phone_e164}>
              {t(lang, "common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
