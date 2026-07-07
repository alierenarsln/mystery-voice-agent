// Audit engine — SERVER ONLY. Scores a call transcript against a scenario rubric
// using Google Gemini with structured (JSON-schema-constrained) output.
//
// Free tier: gemini-2.0-flash (get a key at https://aistudio.google.com/apikey).
import type { RubricItem, RubricKey } from "./types";
import { RUBRIC_KEYS } from "./types";
import { RUBRIC_LABELS } from "./i18n";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";

export interface AuditResult {
  overall_score: number; // 0-100
  scores: Record<RubricKey, number>; // each 0-100
  strengths: string;
  weaknesses: string;
  summary: string;
  red_flags: string[];
}

// Gemini responseSchema (OpenAPI subset — UPPERCASE types, no additionalProperties).
// Numeric ranges aren't enforceable in the schema, so we clamp in code.
const AUDIT_SCHEMA = {
  type: "OBJECT",
  properties: {
    overall_score: { type: "INTEGER" },
    scores: {
      type: "OBJECT",
      properties: Object.fromEntries(
        RUBRIC_KEYS.map((k) => [k, { type: "INTEGER" }])
      ),
      required: RUBRIC_KEYS,
    },
    strengths: { type: "STRING" },
    weaknesses: { type: "STRING" },
    summary: { type: "STRING" },
    red_flags: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: [
    "overall_score",
    "scores",
    "strengths",
    "weaknesses",
    "summary",
    "red_flags",
  ],
};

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
 * Throws if GEMINI_API_KEY is missing or the transcript is empty.
 */
export async function runAudit({
  transcript,
  rubric,
  language = "tr",
  scenarioGoal,
  mustAsk = [],
}: RunAuditInput): Promise<AuditResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  if (!transcript?.trim()) {
    throw new Error("Transcript is empty — nothing to audit");
  }

  const rubricText =
    rubric.length > 0
      ? rubric.map(rubricLine).join("\n")
      : RUBRIC_KEYS.map(
          (k) =>
            `- ${k} ("${RUBRIC_LABELS[k]?.tr ?? k}"): ağırlık %${Math.round(100 / RUBRIC_KEYS.length)}`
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
    mustAsk.length
      ? `Temsilcinin ele alması beklenen konular: ${mustAsk.join(", ")}`
      : "",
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

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: AUDIT_SCHEMA,
        temperature: 0.3,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Gemini audit failed (${res.status}): ${detail.slice(0, 500)}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
      finishReason?: string;
    }>;
    promptFeedback?: { blockReason?: string };
  };

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    const reason =
      data?.promptFeedback?.blockReason ||
      data?.candidates?.[0]?.finishReason ||
      "no output";
    throw new Error(`Gemini returned no usable output (${reason})`);
  }

  const raw = JSON.parse(text) as AuditResult;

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
