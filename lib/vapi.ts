// Vapi REST client — SERVER ONLY. Never import into a client component.
import type { Scenario } from "./types";

const VAPI_BASE = "https://api.vapi.ai";

function vapiHeaders() {
  const key = process.env.VAPI_API_KEY;
  if (!key) throw new Error("VAPI_API_KEY is not set");
  return {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

export interface CreateOutboundCallInput {
  targetPhone: string; // E.164, e.g. +905321234567
  scenario: Scenario;
}

export interface VapiCallResult {
  id: string;
  status?: string;
  [k: string]: unknown;
}

/**
 * Start an outbound call through the pre-configured Vapi assistant.
 * The scenario is injected via `assistantOverrides.variableValues`, which the
 * assistant's system prompt references as {{persona}}, {{goal}}, etc.
 */
export async function createOutboundCall({
  targetPhone,
  scenario,
}: CreateOutboundCallInput): Promise<VapiCallResult> {
  const assistantId = process.env.VAPI_ASSISTANT_ID;
  const phoneNumberId = process.env.VAPI_PHONE_NUMBER_ID;
  if (!assistantId) throw new Error("VAPI_ASSISTANT_ID is not set");
  if (!phoneNumberId) throw new Error("VAPI_PHONE_NUMBER_ID is not set");

  const variableValues = {
    persona: scenario.persona ?? "",
    goal: scenario.goal ?? "",
    opening_line: scenario.opening_line ?? "",
    // Vapi variableValues must be primitives/strings — serialise arrays.
    must_ask: (scenario.must_ask ?? []).join(", "),
    objections: (scenario.objections ?? []).join(", "),
    language: scenario.language,
  };

  const body = {
    assistantId,
    phoneNumberId,
    customer: { number: targetPhone },
    assistantOverrides: { variableValues },
  };

  const res = await fetch(`${VAPI_BASE}/call`, {
    method: "POST",
    headers: vapiHeaders(),
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Vapi call failed (${res.status}): ${detail}`);
  }

  return (await res.json()) as VapiCallResult;
}

/** Fetch a call's full record from Vapi (used to backfill recording/cost). */
export async function getVapiCall(vapiCallId: string): Promise<VapiCallResult> {
  const res = await fetch(`${VAPI_BASE}/call/${vapiCallId}`, {
    headers: vapiHeaders(),
  });
  if (!res.ok) {
    throw new Error(`Vapi getCall failed (${res.status})`);
  }
  return (await res.json()) as VapiCallResult;
}

export interface VapiAssistant {
  id: string;
  name?: string;
  firstMessage?: string;
  model?: {
    provider?: string;
    model?: string;
    messages?: { role: string; content: string }[];
  };
  [k: string]: unknown;
}

/** Read a Vapi assistant (used to pull its live system prompt into the editor). */
export async function getVapiAssistant(assistantId: string): Promise<VapiAssistant> {
  const res = await fetch(`${VAPI_BASE}/assistant/${assistantId}`, {
    headers: vapiHeaders(),
  });
  if (!res.ok) {
    throw new Error(`Vapi getAssistant failed (${res.status})`);
  }
  return (await res.json()) as VapiAssistant;
}

/**
 * Push the edited system prompt + first message to a Vapi assistant. We fetch
 * the current model block first and only replace the system message, so we
 * don't clobber the provider/model/tools already configured on the assistant.
 */
export async function updateVapiAssistant(
  assistantId: string,
  patch: { systemPrompt?: string | null; firstMessage?: string | null }
): Promise<VapiAssistant> {
  const current = await getVapiAssistant(assistantId);
  const body: Record<string, unknown> = {};

  if (patch.firstMessage != null) body.firstMessage = patch.firstMessage;

  if (patch.systemPrompt != null) {
    const model = current.model ?? {};
    const messages = Array.isArray(model.messages) ? [...model.messages] : [];
    const sysIdx = messages.findIndex((m) => m.role === "system");
    if (sysIdx >= 0) messages[sysIdx] = { role: "system", content: patch.systemPrompt };
    else messages.unshift({ role: "system", content: patch.systemPrompt });
    body.model = { ...model, messages };
  }

  if (Object.keys(body).length === 0) return current;

  const res = await fetch(`${VAPI_BASE}/assistant/${assistantId}`, {
    method: "PATCH",
    headers: vapiHeaders(),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Vapi updateAssistant failed (${res.status}): ${detail}`);
  }
  return (await res.json()) as VapiAssistant;
}
