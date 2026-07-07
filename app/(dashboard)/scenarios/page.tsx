"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t, RUBRIC_LABELS } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Scenario, Language, RubricItem } from "@/lib/types";
import { RUBRIC_KEYS } from "@/lib/types";
import { Plus, Pencil, Trash2 } from "lucide-react";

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
  objections: string; // comma separated
  must_ask: string; // comma separated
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

const toList = (s: string) =>
  s.split(",").map((x) => x.trim()).filter(Boolean);

export default function ScenariosPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [scenarios, setScenarios] = React.useState<Scenario[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Draft>(emptyDraft(lang));
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    const { data } = await supabase
      .from("scenarios")
      .select("*")
      .order("created_at", { ascending: false });
    setScenarios((data as Scenario[]) ?? []);
    setLoading(false);
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setDraft(emptyDraft(lang));
    setOpen(true);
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
    if (draft.id) {
      await supabase.from("scenarios").update(payload).eq("id", draft.id);
    } else {
      await supabase.from("scenarios").insert(payload);
    }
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary dark:text-foreground">
          {t(lang, "scenarios.title")}
        </h1>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          {t(lang, "scenarios.new")}
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">{t(lang, "common.loading")}</p>
      ) : scenarios.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            {t(lang, "overview.noData")}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {scenarios.map((s) => (
            <Card key={s.id}>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{s.name}</span>
                      <Badge variant="outline">{s.language.toUpperCase()}</Badge>
                      {!s.active && <Badge variant="secondary">off</Badge>}
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {s.goal}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(s)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(s.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(s.rubric ?? []).map((r) => (
                    <Badge key={r.key} variant="secondary" className="font-normal">
                      {RUBRIC_LABELS[r.key]?.[lang] ?? r.key} %{r.weight}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Editor */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {draft.id ? t(lang, "common.edit") : t(lang, "scenarios.new")}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 grid gap-2">
                <Label>{t(lang, "targets.brand")}</Label>
                <Input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>{t(lang, "targets.language")}</Label>
                <Select
                  value={draft.language}
                  onChange={(e) =>
                    setDraft({ ...draft, language: e.target.value as Language })
                  }
                >
                  <option value="tr">TR</option>
                  <option value="en">EN</option>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Persona</Label>
              <Textarea
                value={draft.persona}
                onChange={(e) => setDraft({ ...draft, persona: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Goal</Label>
              <Textarea
                value={draft.goal}
                onChange={(e) => setDraft({ ...draft, goal: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Opening line</Label>
              <Input
                value={draft.opening_line}
                onChange={(e) =>
                  setDraft({ ...draft, opening_line: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Objections (virgülle)</Label>
                <Input
                  value={draft.objections}
                  onChange={(e) =>
                    setDraft({ ...draft, objections: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Must ask (virgülle)</Label>
                <Input
                  value={draft.must_ask}
                  onChange={(e) =>
                    setDraft({ ...draft, must_ask: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Rubric editor */}
            <div className="grid gap-3 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <Label>{t(lang, "scenarios.rubric")}</Label>
                <Badge variant={rubricTotal === 100 ? "success" : "warning"}>
                  Σ {rubricTotal}%
                </Badge>
              </div>
              {draft.rubric.map((r) => (
                <div key={r.key} className="grid grid-cols-[1fr_2fr_auto] items-center gap-3">
                  <span className="text-sm">
                    {RUBRIC_LABELS[r.key]?.[lang] ?? r.key}
                  </span>
                  <Slider
                    value={[r.weight]}
                    min={0}
                    max={50}
                    step={5}
                    onValueChange={(v) => setWeight(r.key, v[0])}
                  />
                  <span className="w-10 text-right text-sm font-medium">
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
