// Audit engine — SERVER ONLY. Scores a call transcript against a scenario rubric
// using an LLM via OpenRouter (OpenAI-compatible), with JSON output.
//
// Default model: google/gemini-2.5-flash (cheap + reliable, strong Turkish).
// Get a key at https://openrouter.ai/keys and top up a few $ of credit.
import type { RubricItem, RubricKey } from "./types";
import { RUBRIC_KEYS } from "./types";
import { RUBRIC_LABELS } from "./i18n";

const OPENROUTER_MODEL =
  process.env.OPENROUTER_MODEL || "anthropic/claude-sonnet-4.5";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

export interface AuditResult {
  overall_score: number; // 0-100
  scores: Record<RubricKey, number>; // each 0-100
  strengths: string;
  weaknesses: string;
  summary: string;
  red_flags: string[];
}

function clamp(n: unknown): number {
  const v = typeof n === "number" ? n : Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(100, Math.round(v)));
}

function rubricLine(item: RubricItem): string {
  const label = RUBRIC_LABELS[item.key]?.tr ?? item.key;
  return `- ${item.key} ("${label}"): ağırlık %${item.weight}`;
}

/** Strip ```json fences if a model wraps the JSON despite json_object mode. */
function extractJson(text: string): string {
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) return fence[1].trim();
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return text.slice(start, end + 1);
  }
  return text.trim();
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
 * Throws if OPENROUTER_API_KEY is missing or the transcript is empty.
 */
export async function runAudit({
  transcript,
  rubric,
  language = "tr",
  scenarioGoal,
  mustAsk = [],
}: RunAuditInput): Promise<AuditResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not set");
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

  const scoreKeys = RUBRIC_KEYS.map((k) => `"${k}": <int 0-100>`).join(", ");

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
    "",
    "Return ONLY a JSON object with EXACTLY this shape (no markdown, no extra keys):",
    `{"overall_score": <int 0-100>, "scores": {${scoreKeys}}, "strengths": <string>, "weaknesses": <string>, "summary": <string, 2-3 sentences>, "red_flags": [<string>, ...]}`,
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
    "Yukarıdaki transkripti rubriğe göre puanla ve istenen JSON çıktısını üret.",
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      // Optional attribution headers (used by OpenRouter for rankings).
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      "X-Title": "Mystery Voice Agent",
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 2048,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(
      `OpenRouter audit failed (${res.status}): ${detail.slice(0, 500)}`
    );
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    error?: { message?: string };
  };

  const content = data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error(
      `OpenRouter returned no output: ${data?.error?.message ?? "empty"}`
    );
  }

  const raw = JSON.parse(extractJson(content)) as AuditResult;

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
