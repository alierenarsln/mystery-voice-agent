"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t, RUBRIC_LABELS } from "@/lib/i18n";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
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
import type { Scenario, Language, RubricItem } from "@/lib/types";
import { RUBRIC_KEYS } from "@/lib/types";
import { Plus, Pencil, Trash2, ListChecks, Sparkles, Loader2 } from "lucide-react";

function defaultRubric(lang: Language): RubricItem[] {
  const weights: Record<string, number> = {
    karsilama: 15,
    ihtiyac_analizi: 20,
    urun_bilgisi: 20,
    itiraz_yonetimi: 20,
    kapanis: 15,
    ton: 10,
  };
  return RUBRIC_KEYS.map((key) => ({
    key,
    label: RUBRIC_LABELS[key][lang],
    weight: weights[key] ?? Math.round(100 / RUBRIC_KEYS.length),
  }));
}

interface Draft {
  id: string;
  name: string;
  language: Language;
  persona: string;
  goal: string;
  opening_line: string;
  objections: string;
  must_ask: string;
  rubric: RubricItem[];
  active: boolean;
}

function emptyDraft(lang: Language): Draft {
  return {
    id: "",
    name: "",
    language: lang,
    persona: "",
    goal: "",
    opening_line: "",
    objections: "",
    must_ask: "",
    rubric: defaultRubric(lang),
    active: true,
  };
}

const toList = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

export default function ScenariosPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [scenarios, setScenarios] = React.useState<Scenario[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Draft>(emptyDraft(lang));
  const [saving, setSaving] = React.useState(false);
  const [brief, setBrief] = React.useState("");
  const [generating, setGenerating] = React.useState(false);
  const [genError, setGenError] = React.useState("");

  const load = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("scenarios")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      const rows = (data as Scenario[]) ?? [];
      setScenarios(rows);
      setState(rows.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setDraft(emptyDraft(lang));
    setBrief("");
    setGenError("");
    setOpen(true);
  }

  async function generate() {
    if (!brief.trim()) return;
    setGenerating(true);
    setGenError("");
    try {
      const res = await fetch("/api/scenarios/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief, language: draft.language }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "hata");
      setDraft((d) => ({
        ...d,
        name: d.name || j.name || "",
        persona: j.persona || "",
        goal: j.goal || "",
        opening_line: j.opening_line || "",
        objections: Array.isArray(j.objections) ? j.objections.join(", ") : "",
        must_ask: Array.isArray(j.must_ask) ? j.must_ask.join(", ") : "",
      }));
    } catch (e) {
      setGenError(e instanceof Error ? e.message : String(e));
    } finally {
      setGenerating(false);
    }
  }
  function openEdit(s: Scenario) {
    setDraft({
      id: s.id,
      name: s.name,
      language: s.language,
      persona: s.persona ?? "",
      goal: s.goal ?? "",
      opening_line: s.opening_line ?? "",
      objections: (s.objections ?? []).join(", "),
      must_ask: (s.must_ask ?? []).join(", "),
      rubric: s.rubric?.length ? s.rubric : defaultRubric(s.language),
      active: s.active,
    });
    setOpen(true);
  }

  const rubricTotal = draft.rubric.reduce((sum, r) => sum + r.weight, 0);
  function setWeight(key: string, weight: number) {
    setDraft((d) => ({
      ...d,
      rubric: d.rubric.map((r) => (r.key === key ? { ...r, weight } : r)),
    }));
  }

  async function save() {
    setSaving(true);
    const payload = {
      name: draft.name,
      language: draft.language,
      persona: draft.persona || null,
      goal: draft.goal || null,
      opening_line: draft.opening_line || null,
      objections: toList(draft.objections),
      must_ask: toList(draft.must_ask),
      rubric: draft.rubric,
      active: draft.active,
    };
    if (draft.id) await supabase.from("scenarios").update(payload).eq("id", draft.id);
    else await supabase.from("scenarios").insert(payload);
    setSaving(false);
    setOpen(false);
    load();
  }
  async function remove(id: string) {
    if (!confirm(t(lang, "common.delete") + "?")) return;
    await supabase.from("scenarios").delete().eq("id", id);
    load();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>
          {t(lang, "scenarios.title")}
        </h2>
        <Button onClick={openNew}>
          <Plus size={16} /> {t(lang, "scenarios.new")}
        </Button>
      </div>

      {state === "loading" ? (
        <div className="grid gap-4 md:grid-cols-2">
          <SkeletonCard lines={4} />
          <SkeletonCard lines={4} />
        </div>
      ) : state === "error" ? (
        <Panel>
          <StateView tone="error" icon={<ListChecks size={26} />} title={t(lang, "common.error")} />
        </Panel>
      ) : state === "empty" ? (
        <Panel>
          <StateView
            tone="empty"
            icon={<ListChecks size={26} />}
            title={t(lang, "scenarios.empty.title")}
            description={t(lang, "scenarios.empty.desc")}
            action={
              <Button onClick={openNew}>
                <Plus size={15} /> {t(lang, "scenarios.new")}
              </Button>
            }
          />
        </Panel>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {scenarios.map((s) => (
            <Panel key={s.id}>
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span style={{ font: "var(--text-h3)", color: "var(--foreground)" }}>{s.name}</span>
                      <Badge tone="outline">{s.language.toUpperCase()}</Badge>
                      {!s.active && <Badge tone="neutral">off</Badge>}
                    </div>
                    <p className="mt-1 line-clamp-2" style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
                      {s.goal}
                    </p>
                  </div>
                  <div className="flex flex-none gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(s)}>
                      <Pencil size={15} />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(s.id)}>
                      <Trash2 size={15} color="var(--destructive)" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(s.rubric ?? []).map((r) => (
                    <Badge key={r.key} tone="neutral">
                      {RUBRIC_LABELS[r.key]?.[lang] ?? r.key} %{r.weight}
                    </Badge>
                  ))}
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}

      {/* Editor */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{draft.id ? t(lang, "common.edit") : t(lang, "scenarios.new")}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            {/* AI prompt generator */}
            <div className="grid gap-2 rounded-lg border p-3" style={{ background: "var(--muted)" }}>
              <Label className="inline-flex items-center gap-1.5">
                <Sparkles size={14} color="var(--primary)" />
                {lang === "tr" ? "AI ile prompt oluştur" : "Generate with AI"}
              </Label>
              <div className="flex gap-2">
                <Input
                  placeholder={lang === "tr" ? "Örn: Angola'ya ECTN fiyatı soran, fiyat-odaklı ihracatçı" : "e.g. price-focused exporter asking ECTN cost to Angola"}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); generate(); } }}
                />
                <Button type="button" variant="outline" onClick={generate} disabled={generating || !brief.trim()}>
                  {generating ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
                  {generating ? (lang === "tr" ? "Üretiliyor…" : "Generating…") : lang === "tr" ? "Oluştur" : "Generate"}
                </Button>
              </div>
              {genError && <p className="text-xs" style={{ color: "var(--destructive)" }}>{genError}</p>}
              <p style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                {lang === "tr" ? "Kısa bir tarif yaz; aşağıdaki alanları AI doldursun, sonra düzenle." : "Describe it briefly; AI fills the fields below, then edit."}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 grid gap-2">
                <Label>{t(lang, "targets.brand")}</Label>
                <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </div>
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
            </div>
            <div className="grid gap-2">
              <Label>Persona</Label>
              <Textarea value={draft.persona} onChange={(e) => setDraft({ ...draft, persona: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Goal</Label>
              <Textarea value={draft.goal} onChange={(e) => setDraft({ ...draft, goal: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Opening line</Label>
              <Input value={draft.opening_line} onChange={(e) => setDraft({ ...draft, opening_line: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Objections (virgülle)</Label>
                <Input value={draft.objections} onChange={(e) => setDraft({ ...draft, objections: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Must ask (virgülle)</Label>
                <Input value={draft.must_ask} onChange={(e) => setDraft({ ...draft, must_ask: e.target.value })} />
              </div>
            </div>

            <div className="grid gap-3 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <Label>{t(lang, "scenarios.rubric")}</Label>
                <Badge tone={rubricTotal === 100 ? "success" : "warning"}>Σ {rubricTotal}%</Badge>
              </div>
              {draft.rubric.map((r) => (
                <div key={r.key} className="grid grid-cols-[1fr_2fr_auto] items-center gap-3">
                  <span className="text-sm">{RUBRIC_LABELS[r.key]?.[lang] ?? r.key}</span>
                  <Slider value={[r.weight]} min={0} max={50} step={5} onValueChange={(v) => setWeight(r.key, v[0])} />
                  <span className="w-10 text-right text-sm font-medium" style={{ fontFamily: "var(--font-mono)" }}>
                    %{r.weight}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t(lang, "common.cancel")}
            </Button>
            <Button onClick={save} disabled={saving || !draft.name}>
              {t(lang, "common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
