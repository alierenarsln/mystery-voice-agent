"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Target, Language } from "@/lib/types";
import { Plus, Pencil, Trash2, Phone } from "lucide-react";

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
  const [loading, setLoading] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Draft>(empty);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    const { data } = await supabase
      .from("targets")
      .select("*")
      .order("brand", { ascending: true })
      .order("created_at", { ascending: true });
    setTargets((data as Target[]) ?? []);
    setLoading(false);
  }, [supabase]);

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
    if (draft.id) {
      await supabase.from("targets").update(payload).eq("id", draft.id);
    } else {
      await supabase.from("targets").insert(payload);
    }
    setSaving(false);
    setOpen(false);
    load();
  }

  async function remove(id: string) {
    if (!confirm(t(lang, "common.delete") + "?")) return;
    await supabase.from("targets").delete().eq("id", id);
    load();
  }

  // Group by brand
  const groups = targets.reduce<Record<string, Target[]>>((acc, tg) => {
    (acc[tg.brand] ??= []).push(tg);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary dark:text-foreground">
          {t(lang, "targets.title")}
        </h1>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          {t(lang, "targets.new")}
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">{t(lang, "common.loading")}</p>
      ) : targets.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            {t(lang, "overview.noData")}
          </CardContent>
        </Card>
      ) : (
        Object.entries(groups).map(([brand, items]) => (
          <Card key={brand}>
            <CardContent className="p-0">
              <div className="flex items-center gap-2 border-b px-6 py-3">
                <span className="font-semibold">{brand}</span>
                <Badge variant="secondary">{items.length}</Badge>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t(lang, "targets.phone")}</TableHead>
                    <TableHead>{t(lang, "targets.department")}</TableHead>
                    <TableHead>{t(lang, "targets.language")}</TableHead>
                    <TableHead>{t(lang, "targets.monthly")}</TableHead>
                    <TableHead>{t(lang, "targets.active")}</TableHead>
                    <TableHead className="text-right"> </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((tg) => (
                    <TableRow key={tg.id}>
                      <TableCell className="font-mono text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                          {tg.phone_e164}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {tg.department ?? "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{tg.language.toUpperCase()}</Badge>
                      </TableCell>
                      <TableCell>{tg.monthly_calls}</TableCell>
                      <TableCell>
                        {tg.active ? (
                          <Badge variant="success">●</Badge>
                        ) : (
                          <Badge variant="secondary">○</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(tg)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => remove(tg.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))
      )}

      {/* Editor dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {draft.id ? t(lang, "common.edit") : t(lang, "targets.new")}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label>{t(lang, "targets.brand")}</Label>
              <Input
                value={draft.brand}
                onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>{t(lang, "targets.phone")} (E.164)</Label>
              <Input
                placeholder="+905321234567"
                value={draft.phone_e164}
                onChange={(e) =>
                  setDraft({ ...draft, phone_e164: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>{t(lang, "targets.department")}</Label>
                <Input
                  value={draft.department}
                  onChange={(e) =>
                    setDraft({ ...draft, department: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Website</Label>
                <Input
                  value={draft.website}
                  onChange={(e) =>
                    setDraft({ ...draft, website: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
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
              <div className="grid gap-2">
                <Label>{t(lang, "targets.monthly")}</Label>
                <Input
                  type="number"
                  min={0}
                  value={draft.monthly_calls}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      monthly_calls: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <Label>{t(lang, "targets.active")}</Label>
              <Switch
                checked={draft.active}
                onCheckedChange={(v) => setDraft({ ...draft, active: v })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t(lang, "common.cancel")}
            </Button>
            <Button
              onClick={save}
              disabled={saving || !draft.brand || !draft.phone_e164}
            >
              {t(lang, "common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
