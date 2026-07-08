import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const maxDuration = 30;

// AI-generate a mystery-shopper scenario from a short brief. Session-gated
// (costs a token call). Returns persona/goal/opening_line/objections/must_ask
// that the Scenarios editor drops straight into the form.

const MODEL = process.env.OPENROUTER_MODEL || "anthropic/claude-sonnet-4.5";

function extractJson(text: string): string {
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) return fence[1].trim();
  const s = text.indexOf("{"), e = text.lastIndexOf("}");
  return s !== -1 && e > s ? text.slice(s, e + 1) : text.trim();
}

export async function POST(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "OPENROUTER_API_KEY yok" }, { status: 500 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
  const brief = String(body.brief ?? "").trim();
  const language = body.language === "en" ? "en" : "tr";
  if (!brief) return NextResponse.json({ error: "brief zorunlu" }, { status: 400 });

  const langNote = language === "en"
    ? "Write all fields in English."
    : "Tüm alanları Türkçe yaz.";

  const system = [
    "You design realistic mystery-shopper call scenarios for auditing a sales representative.",
    "The AI plays a genuine prospective customer who phones the business. Given a short brief, produce a concrete scenario.",
    langNote,
    "Return ONLY a JSON object with EXACTLY this shape (no markdown):",
    `{"name": <short scenario title>, "persona": <2-3 sentence customer persona>, "goal": <what this call tests, 1 sentence>, "opening_line": <the customer's natural first sentence on the call>, "objections": [<3-4 short objections the customer raises>], "must_ask": [<3-4 topics the rep should cover>]}`,
  ].join(" ");

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Title": "Mystery Voice Agent",
      },
      body: JSON.stringify({
        model: MODEL,
        response_format: { type: "json_object" },
        temperature: 0.6,
        max_tokens: 900,
        messages: [
          { role: "system", content: system },
          { role: "user", content: `Brief: ${brief}` },
        ],
      }),
    });
    if (!res.ok) {
      const d = await res.text();
      return NextResponse.json({ error: `OpenRouter ${res.status}: ${d.slice(0, 200)}` }, { status: 502 });
    }
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) return NextResponse.json({ error: "boş yanıt" }, { status: 502 });
    const raw = JSON.parse(extractJson(content));
    return NextResponse.json({
      name: String(raw.name ?? ""),
      persona: String(raw.persona ?? ""),
      goal: String(raw.goal ?? ""),
      opening_line: String(raw.opening_line ?? ""),
      objections: Array.isArray(raw.objections) ? raw.objections.map(String) : [],
      must_ask: Array.isArray(raw.must_ask) ? raw.must_ask.map(String) : [],
    });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "hata" }, { status: 500 });
  }
}
