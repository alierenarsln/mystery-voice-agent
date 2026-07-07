// Audit engine — SERVER ONLY. Scores a call transcript against a scenario rubric
// using Claude with structured (JSON-schema-constrained) output.
import Anthropic from "@anthropic-ai/sdk";
import type { RubricItem, RubricKey } from "./types";
import { RUBRIC_KEYS } from "./types";
import { RUBRIC_LABELS } from "./i18n";

const DEFAULT_MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-4-8";

export interface AuditResult {
  overall_score: number; // 0-100
  scores: Record<RubricKey, number>; // each 0-100
  strengths: string;
  weaknesses: string;
  summary: string;
  red_flags: string[];
}

// JSON Schema for structured output. Note: structured outputs don't support
// numeric min/max, so ranges are enforced via the prompt + clamped in code.
const AUDIT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    overall_score: { type: "integer" },
    scores: {
      type: "object",
      additionalProperties: false,
      properties: Object.fromEntries(
        RUBRIC_KEYS.map((k) => [k, { type: "integer" }])
      ),
      required: RUBRIC_KEYS,
    },
    strengths: { type: "string" },
    weaknesses: { type: "string" },
    summary: { type: "string" },
    red_flags: { type: "array", items: { type: "string" } },
  },
  required: [
    "overall_score",
    "scores",
    "strengths",
    "weaknesses",
    "summary",
    "red_flags",
  ],
} as const;

function clamp(n: unknown): number {
  const v = typeof n === "number" ? n : Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(100, Math.round(v)));
}

function rubricLine(item: RubricItem): string {
  const label = RUBRIC_LABELS[item.key]?.tr ?? item.key;
  return `- ${item.key} ("${label}"): ağırlık %${item.weight}`;
}

export interface RunAuditInput {
  transcript: string;
  rubric: RubricItem[];
  language?: "tr" | "en";
  scenarioGoal?: string | null;
  mustAsk?: string[];
}

/**
 * Score a transcript. Returns a validated, clamped AuditResult.
 * Throws if ANTHROPIC_API_KEY is missing or the transcript is empty.
 */
export async function runAudit({
  transcript,
  rubric,
  language = "tr",
  scenarioGoal,
  mustAsk = [],
}: RunAuditInput): Promise<AuditResult> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not set");
  }
  if (!transcript?.trim()) {
    throw new Error("Transcript is empty — nothing to audit");
  }

  const client = new Anthropic();

  const rubricText =
    rubric.length > 0
      ? rubric.map(rubricLine).join("\n")
      : RUBRIC_KEYS.map(
          (k) => `- ${k} ("${RUBRIC_LABELS[k]?.tr ?? k}"): ağırlık %${Math.round(100 / RUBRIC_KEYS.length)}`
        ).join("\n");

  const langNote =
    language === "en"
      ? "The call is in English. Write strengths/weaknesses/summary in English."
      : "Çağrı Türkçedir. strengths/weaknesses/summary alanlarını Türkçe yaz.";

  const system = [
    "You are a strict but fair mystery-shopper call auditor evaluating a sales representative.",
    "You score ONLY based on evidence found in the transcript. Quote short evidence in strengths/weaknesses.",
    "Be realistic and calibrated — do not inflate scores. A mediocre call is 50-65, a strong call is 80+, a poor call is below 40.",
    "All sub-scores and the overall score are integers on a 0-100 scale.",
    "The overall_score should roughly reflect the weighted average of the sub-scores using the rubric weights.",
    "red_flags = concrete, serious problems (rudeness, misinformation, hung up, no follow-up, GDPR/price violations). Empty array if none.",
    langNote,
  ].join(" ");

  const user = [
    scenarioGoal ? `Senaryo hedefi: ${scenarioGoal}` : "",
    mustAsk.length ? `Temsilcinin ele alması beklenen konular: ${mustAsk.join(", ")}` : "",
    "",
    "Değerlendirme rubriği (ağırlıklar):",
    rubricText,
    "",
    "TRANSKRİPT:",
    "-----",
    transcript.slice(0, 40000),
    "-----",
    "",
    "Yukarıdaki transkripti rubriğe göre puanla ve istenen JSON şemasına uygun çıktı üret.",
  ]
    .filter(Boolean)
    .join("\n");

  // `output_config` (structured outputs) is transmitted as part of the request
  // body. It's an extra property on a non-literal object, so it passes the type
  // check and is still sent to the API even on SDK versions that don't type it.
  const params = {
    model: DEFAULT_MODEL,
    max_tokens: 4096,
    system,
    messages: [{ role: "user" as const, content: user }],
    output_config: {
      format: { type: "json_schema" as const, schema: AUDIT_SCHEMA },
    },
  };

  const response = await client.messages.create(params);

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Audit model returned no text output");
  }

  const raw = JSON.parse(textBlock.text) as AuditResult;

  const scores = {} as Record<RubricKey, number>;
  for (const k of RUBRIC_KEYS) {
    scores[k] = clamp(raw.scores?.[k]);
  }

  return {
    overall_score: clamp(raw.overall_score),
    scores,
    strengths: String(raw.strengths ?? ""),
    weaknesses: String(raw.weaknesses ?? ""),
    summary: String(raw.summary ?? ""),
    red_flags: Array.isArray(raw.red_flags) ? raw.red_flags.map(String) : [],
  };
}
