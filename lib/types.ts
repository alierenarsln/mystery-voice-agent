// Shared domain types mirroring the Supabase schema (0001_init.sql).

export type Language = "tr" | "en";

export interface Target {
  id: string;
  brand: string;
  website: string | null;
  phone_e164: string;
  department: string | null;
  language: Language;
  monthly_calls: number;
  active: boolean;
  org_id: string | null;
  created_at: string;
}

/** A single weighted rubric criterion. Keys match the audit `scores` object. */
export interface RubricItem {
  key: RubricKey;
  label: string;
  weight: number; // 0-100, weights sum to 100 across items
}

export type RubricKey =
  | "karsilama"
  | "ihtiyac_analizi"
  | "urun_bilgisi"
  | "itiraz_yonetimi"
  | "kapanis"
  | "ton";

export const RUBRIC_KEYS: RubricKey[] = [
  "karsilama",
  "ihtiyac_analizi",
  "urun_bilgisi",
  "itiraz_yonetimi",
  "kapanis",
  "ton",
];

export interface Scenario {
  id: string;
  name: string;
  language: Language;
  persona: string | null;
  goal: string | null;
  opening_line: string | null;
  objections: string[];
  must_ask: string[];
  rubric: RubricItem[];
  active: boolean;
  org_id: string | null;
  created_at: string;
}

export type CallStatus =
  | "scheduled"
  | "queued"
  | "in-progress"
  | "completed"
  | "failed";

export interface Call {
  id: string;
  target_id: string | null;
  scenario_id: string | null;
  status: CallStatus;
  scheduled_at: string | null;
  vapi_call_id: string | null;
  started_at: string | null;
  ended_at: string | null;
  duration_sec: number | null;
  recording_url: string | null;
  transcript: string | null;
  cost: number | null;
  org_id: string | null;
  created_at: string;
  // joined
  target?: Target;
  scenario?: Scenario;
  audit?: Audit;
}

export interface Audit {
  id: string;
  call_id: string;
  overall_score: number;
  scores: Record<RubricKey, number>;
  strengths: string | null;
  weaknesses: string | null;
  summary: string | null;
  red_flags: string[];
  created_at: string;
}

export interface Profile {
  id: string;
  email: string | null;
  role: string;
  org_id: string | null;
}

// ── Voice-agent product catalog (0003_agents.sql) ──────────────────────────
export type AgentCategory = "internal" | "sellable";
export type AgentStatus = "live" | "draft" | "planned";
export type AgentDirection = "inbound" | "outbound";
export type AgentLanguage = "tr" | "en" | "both";

export interface Agent {
  id: string;
  key: string;
  name: string;
  description: string | null;
  category: AgentCategory;
  status: AgentStatus;
  direction: AgentDirection;
  language: AgentLanguage;
  vapi_assistant_id: string | null;
  elevenlabs_agent_id: string | null;
  platform: "vapi" | "elevenlabs" | "tool" | "n8n";
  phone_number_id: string | null;
  first_message: string | null;
  system_prompt: string | null;
  knowledge_base: string | null;
  active: boolean;
  org_id: string | null;
  created_at: string;
  updated_at: string;
}
