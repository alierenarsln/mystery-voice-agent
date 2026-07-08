"use client";

import * as React from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { STARTER_CATALOG } from "@/lib/agent-catalog";
import type { Agent, AgentCategory, AgentStatus } from "@/lib/types";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { StateView } from "@/components/ui/state-view";
import { SkeletonCard } from "@/components/ui/skeleton";
import {
  Boxes,
  PhoneIncoming,
  PhoneOutgoing,
  Settings2,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

const STATUS_TONE: Record<AgentStatus, "success" | "warning" | "neutral"> = {
  live: "success",
  draft: "warning",
  planned: "neutral",
};

const CATEGORY_ORDER: AgentCategory[] = ["internal", "sellable"];

export default function AgentsPage() {
  const { lang } = useLang();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);
  const [agents, setAgents] = React.useState<Agent[]>([]);
  const [state, setState] = React.useState<"loading" | "ready" | "empty" | "error">("loading");
  const [seeding, setSeeding] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("agents")
        .select("*")
        .order("category", { ascending: true })
        .order("created_at", { ascending: true });
      if (error) throw error;
      const rows = (data as Agent[]) ?? [];
      setAgents(rows);
      setState(rows.length === 0 ? "empty" : "ready");
    } catch {
      setState("error");
    }
  }, [supabase]);

  React.useEffect(() => {
    load();
  }, [load]);

  async function seed() {
    setSeeding(true);
    try {
      // insert only the keys that don't exist yet (idempotent-ish)
      const existing = new Set(agents.map((a) => a.key));
      const rows = STARTER_CATALOG.filter((c) => !existing.has(c.key)).map((c) => ({
        key: c.key,
        name: c.name,
        description: c.description,
        category: c.category,
        status: c.status,
        direction: c.direction,
        language: c.language,
        vapi_assistant_id: c.vapi_assistant_id,
        first_message: c.first_message,
        system_prompt: c.system_prompt,
        active: c.status !== "planned",
      }));
      if (rows.length) await supabase.from("agents").insert(rows);
      await load();
    } finally {
      setSeeding(false);
    }
  }

  async function toggleActive(a: Agent, next: boolean) {
    setAgents((prev) => prev.map((x) => (x.id === a.id ? { ...x, active: next } : x)));
    await supabase.from("agents").update({ active: next }).eq("id", a.id);
  }

  const header = (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>
          {t(lang, "agents.title")}
        </h2>
        {state === "ready" && (
          <Button variant="outline" onClick={seed} disabled={seeding}>
            <Sparkles size={15} /> {seeding ? t(lang, "agents.seeding") : t(lang, "agents.seed")}
          </Button>
        )}
      </div>
      <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
        {t(lang, "agents.subtitle")}
      </p>
    </div>
  );

  if (state === "loading") {
    return (
      <div className="flex flex-col gap-5">
        {header}
        <SkeletonCard lines={4} />
        <SkeletonCard lines={4} />
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="flex flex-col gap-5">
        {header}
        <Panel>
          <StateView tone="error" icon={<TriangleAlert size={26} />} title={t(lang, "common.error")} />
        </Panel>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="flex flex-col gap-5">
        {header}
        <Panel>
          <StateView
            tone="empty"
            icon={<Boxes size={26} />}
            title={t(lang, "agents.empty.title")}
            description={t(lang, "agents.empty.desc")}
            action={
              <Button onClick={seed} disabled={seeding}>
                <Sparkles size={15} /> {seeding ? t(lang, "agents.seeding") : t(lang, "agents.seed")}
              </Button>
            }
          />
        </Panel>
      </div>
    );
  }

  const byCat = agents.reduce<Record<string, Agent[]>>((acc, a) => {
    (acc[a.category] ??= []).push(a);
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-6">
      {header}

      {CATEGORY_ORDER.filter((c) => byCat[c]?.length).map((cat) => (
        <div key={cat} className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>
              {t(lang, `agents.cat.${cat}` as never)}
            </span>
            <Badge tone="neutral">{byCat[cat].length}</Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {byCat[cat].map((a) => {
              const Dir = a.direction === "inbound" ? PhoneIncoming : PhoneOutgoing;
              return (
                <Panel key={a.id}>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="truncate"
                            style={{ font: "var(--text-label)", color: "var(--foreground)" }}
                          >
                            {a.name}
                          </span>
                          <Badge tone={STATUS_TONE[a.status]} dot>
                            {t(lang, `agents.status.${a.status}` as never)}
                          </Badge>
                        </div>
                        <p
                          style={{
                            font: "var(--text-caption)",
                            color: "var(--muted-foreground)",
                            lineHeight: 1.5,
                          }}
                        >
                          {a.description}
                        </p>
                      </div>
                      <Switch
                        checked={a.active}
                        onCheckedChange={(v) => toggleActive(a, v)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge tone="outline">
                          <Dir size={12} />{" "}
                          {t(lang, `agents.dir.${a.direction}` as never)}
                        </Badge>
                        <Badge tone="outline">{a.language.toUpperCase()}</Badge>
                        {a.vapi_assistant_id && <Badge tone="outline">Vapi</Badge>}
                      </div>
                      <Link href={`/app/agents/${a.id}`}>
                        <Button variant="ghost" size="sm">
                          <Settings2 size={15} /> {t(lang, "agents.edit")}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Panel>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
