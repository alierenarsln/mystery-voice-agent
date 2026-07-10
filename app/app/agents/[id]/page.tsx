"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import type { Agent, AgentCategory, AgentDirection, AgentLanguage, AgentStatus } from "@/lib/types";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SkeletonCard } from "@/components/ui/skeleton";
import { StateView } from "@/components/ui/state-view";
import {
  ArrowLeft,
  CheckCircle2,
  CloudDownload,
  CloudUpload,
  Trash2,
  TriangleAlert,
  PhoneCall,
} from "lucide-react";

export default function AgentEditorPage() {
  const { lang } = useLang();
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);

  const [agent, setAgent] = React.useState<Agent | null>(null);
  const [state, setState] = React.useState<"loading" | "ready" | "error">("loading");
  const [saving, setSaving] = React.useState(false);
  const [pulling, setPulling] = React.useState(false);
  const [syncing, setSyncing] = React.useState(false);
  const [pullingEl, setPullingEl] = React.useState(false);
  const [syncingEl, setSyncingEl] = React.useState(false);
  const [callTo, setCallTo] = React.useState("");
  const [calling, setCalling] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.from("agents").select("*").eq("id", id).maybeSingle();
        if (error || !data) throw error ?? new Error("not found");
        setAgent(data as Agent);
        setState("ready");
      } catch {
        setState("error");
      }
    })();
  }, [id, supabase]);

  function set<K extends keyof Agent>(key: K, value: Agent[K]) {
    setAgent((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  async function save() {
    if (!agent) return;
    setSaving(true);
    setNotice("");
    setError("");
    try {
      const payload = {
        name: agent.name,
        description: agent.description,
        category: agent.category,
        status: agent.status,
        direction: agent.direction,
        language: agent.language,
        vapi_assistant_id: agent.vapi_assistant_id || null,
        elevenlabs_agent_id: agent.elevenlabs_agent_id || null,
        phone_number_id: agent.phone_number_id || null,
        first_message: agent.first_message || null,
        system_prompt: agent.system_prompt || null,
        knowledge_base: agent.knowledge_base || null,
        active: agent.active,
      };
      const { error } = await supabase.from("agents").update(payload).eq("id", agent.id);
      if (error) throw error;
      setNotice(t(lang, "agents.saved"));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  async function pullFromVapi() {
    setPulling(true);
    setNotice("");
    setError("");
    try {
      const res = await fetch(`/api/agents/${id}/vapi`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "vapi_error");
      set("system_prompt", json.system_prompt ?? "");
      set("first_message", json.first_message ?? "");
      setNotice("Vapi ✓");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setPulling(false);
    }
  }

  async function pushToVapi() {
    // Persist first so Vapi gets exactly what's shown.
    await save();
    setSyncing(true);
    setNotice("");
    setError("");
    try {
      const res = await fetch(`/api/agents/${id}/vapi`, { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "vapi_error");
      setNotice(t(lang, "agents.synced"));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSyncing(false);
    }
  }

  async function pullFromEleven() {
    setPullingEl(true);
    setNotice("");
    setError("");
    try {
      const res = await fetch(`/api/agents/${id}/elevenlabs`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "elevenlabs_error");
      set("system_prompt", json.system_prompt ?? "");
      set("first_message", json.first_message ?? "");
      setNotice("ElevenLabs ✓");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setPullingEl(false);
    }
  }

  async function pushToEleven() {
    await save();
    setSyncingEl(true);
    setNotice("");
    setError("");
    try {
      const res = await fetch(`/api/agents/${id}/elevenlabs`, { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "elevenlabs_error");
      setNotice("ElevenLabs'e gönderildi");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSyncingEl(false);
    }
  }

  async function startCall() {
    setCalling(true);
    setNotice("");
    setError("");
    try {
      const res = await fetch(`/api/agents/${id}/call`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to_number: callTo.replace(/\s/g, "") }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "call_error");
      setNotice(`Arama başlatıldı → ${callTo}. Telefon çalıyor…`);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setCalling(false);
    }
  }

  async function remove() {
    if (!agent) return;
    if (!confirm(t(lang, "common.delete") + "?")) return;
    await supabase.from("agents").delete().eq("id", agent.id);
    router.push("/app/agents");
    router.refresh();
  }

  if (state === "loading") return <SkeletonCard lines={8} />;
  if (state === "error" || !agent) {
    return (
      <Panel>
        <StateView tone="error" icon={<TriangleAlert size={26} />} title={t(lang, "common.error")} />
      </Panel>
    );
  }

  const hasVapi = !!(agent.vapi_assistant_id && agent.vapi_assistant_id.trim());
  const hasEleven = !!(agent.elevenlabs_agent_id && agent.elevenlabs_agent_id.trim());

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <Link
          href="/app/agents"
          className="flex items-center gap-1.5"
          style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}
        >
          <ArrowLeft size={16} /> {t(lang, "agents.back")}
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={remove} aria-label={t(lang, "common.delete")}>
            <Trash2 size={16} color="var(--destructive)" />
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving ? t(lang, "common.loading") : t(lang, "common.save")}
          </Button>
        </div>
      </div>

      {(notice || error) && (
        <div
          className="flex items-center gap-2 rounded-md p-3"
          style={{
            background: error
              ? "color-mix(in srgb, var(--destructive) 12%, transparent)"
              : "color-mix(in srgb, var(--success) 12%, transparent)",
          }}
        >
          {error ? (
            <TriangleAlert size={16} color="var(--destructive)" />
          ) : (
            <CheckCircle2 size={16} color="var(--success)" />
          )}
          <span style={{ font: "var(--text-body)", color: "var(--foreground)" }}>
            {error || notice}
          </span>
        </div>
      )}

      <Panel title={t(lang, "agents.f.name")}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>{t(lang, "agents.f.name")}</Label>
            <Input value={agent.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>{t(lang, "agents.f.description")}</Label>
            <Textarea
              rows={2}
              value={agent.description ?? ""}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="grid gap-2">
              <Label>{t(lang, "agents.f.category")}</Label>
              <Select
                value={agent.category}
                onChange={(e) => set("category", e.target.value as AgentCategory)}
              >
                <option value="internal">{t(lang, "agents.cat.internal")}</option>
                <option value="sellable">{t(lang, "agents.cat.sellable")}</option>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>{t(lang, "agents.f.status")}</Label>
              <Select
                value={agent.status}
                onChange={(e) => set("status", e.target.value as AgentStatus)}
              >
                <option value="live">{t(lang, "agents.status.live")}</option>
                <option value="draft">{t(lang, "agents.status.draft")}</option>
                <option value="planned">{t(lang, "agents.status.planned")}</option>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>{t(lang, "agents.f.direction")}</Label>
              <Select
                value={agent.direction}
                onChange={(e) => set("direction", e.target.value as AgentDirection)}
              >
                <option value="inbound">{t(lang, "agents.dir.inbound")}</option>
                <option value="outbound">{t(lang, "agents.dir.outbound")}</option>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>{t(lang, "agents.f.language")}</Label>
              <Select
                value={agent.language}
                onChange={(e) => set("language", e.target.value as AgentLanguage)}
              >
                <option value="both">TR + EN</option>
                <option value="tr">TR</option>
                <option value="en">EN</option>
              </Select>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <Label>{t(lang, "agents.f.active")}</Label>
            <Switch checked={agent.active} onCheckedChange={(v) => set("active", v)} />
          </div>
        </div>
      </Panel>

      <Panel
        title="Vapi"
        description={hasVapi ? undefined : t(lang, "agents.noVapi")}
      >
        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label>{t(lang, "agents.f.vapi")}</Label>
              <Input
                placeholder="790a7edf-…"
                value={agent.vapi_assistant_id ?? ""}
                onChange={(e) => set("vapi_assistant_id", e.target.value)}
                style={{ fontFamily: "var(--font-mono)" }}
              />
            </div>
            <div className="grid gap-2">
              <Label>{t(lang, "agents.f.phone")}</Label>
              <Input
                placeholder="9e0d8da2-…"
                value={agent.phone_number_id ?? ""}
                onChange={(e) => set("phone_number_id", e.target.value)}
                style={{ fontFamily: "var(--font-mono)" }}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={pullFromVapi} disabled={!hasVapi || pulling}>
              <CloudDownload size={15} />{" "}
              {pulling ? t(lang, "agents.pulling") : t(lang, "agents.pull")}
            </Button>
            <Button variant="outline" onClick={pushToVapi} disabled={!hasVapi || syncing}>
              <CloudUpload size={15} />{" "}
              {syncing ? t(lang, "agents.syncing") : t(lang, "agents.sync")}
            </Button>
          </div>
        </div>
      </Panel>

      <Panel
        title="ElevenLabs"
        description={hasEleven ? undefined : "Bu ürüne ElevenLabs Convai ajanı bağlı değil."}
      >
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>ElevenLabs Agent ID</Label>
            <Input
              placeholder="agent_…"
              value={agent.elevenlabs_agent_id ?? ""}
              onChange={(e) => set("elevenlabs_agent_id", e.target.value)}
              style={{ fontFamily: "var(--font-mono)" }}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={pullFromEleven} disabled={!hasEleven || pullingEl}>
              <CloudDownload size={15} />{" "}
              {pullingEl ? t(lang, "agents.pulling") : t(lang, "agents.pull")}
            </Button>
            <Button variant="outline" onClick={pushToEleven} disabled={!hasEleven || syncingEl}>
              <CloudUpload size={15} />{" "}
              {syncingEl ? t(lang, "agents.syncing") : t(lang, "agents.sync")}
            </Button>
          </div>

          {/* Start a real outbound call */}
          <div className="grid gap-2 rounded-lg border p-3">
            <Label>
              {lang === "tr" ? "Bu ajanla arama başlat" : "Start a call with this agent"}
            </Label>
            <div className="flex gap-2">
              <Input
                placeholder="+905xxxxxxxxx"
                value={callTo}
                onChange={(e) => setCallTo(e.target.value)}
                style={{ fontFamily: "var(--font-mono)" }}
              />
              <Button onClick={startCall} disabled={!hasEleven || calling || !callTo.trim()}>
                <PhoneCall size={15} /> {calling ? (lang === "tr" ? "Aranıyor…" : "Calling…") : "Ara"}
              </Button>
            </div>
            <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
              {lang === "tr"
                ? "Ajan girdiğin numarayı gerçek olarak arar (ElevenLabs + Twilio)."
                : "The agent places a real call to this number (ElevenLabs + Twilio)."}
            </span>
          </div>
        </div>
      </Panel>

      <Panel title={t(lang, "agents.f.firstMessage")}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>{t(lang, "agents.f.firstMessage")}</Label>
            <Textarea
              rows={2}
              value={agent.first_message ?? ""}
              onChange={(e) => set("first_message", e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>{t(lang, "agents.f.systemPrompt")}</Label>
            <Textarea
              rows={12}
              value={agent.system_prompt ?? ""}
              onChange={(e) => set("system_prompt", e.target.value)}
              style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
            />
          </div>
          <div className="grid gap-2">
            <Label>{t(lang, "agents.f.knowledgeBase")}</Label>
            <Textarea
              rows={8}
              value={agent.knowledge_base ?? ""}
              onChange={(e) => set("knowledge_base", e.target.value)}
              style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
            />
          </div>
        </div>
      </Panel>
    </div>
  );
}
