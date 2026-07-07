import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number of seconds as m:ss. */
export function formatDuration(sec?: number | null): string {
  if (!sec && sec !== 0) return "—";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Format an ISO date string for display. */
export function formatDate(iso?: string | null, locale = "tr-TR"): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/** Colour token for a 0-100 score. */
export function scoreColor(score?: number | null): string {
  if (score == null) return "text-muted-foreground";
  if (score >= 80) return "text-emerald-500";
  if (score >= 60) return "text-amber-500";
  return "text-red-500";
}

export function scoreBg(score?: number | null): string {
  if (score == null) return "bg-muted";
  if (score >= 80) return "bg-emerald-500";
  if (score >= 60) return "bg-amber-500";
  return "bg-red-500";
}

// ---- Design-system score helpers (CSS-var based) ----
// Big rings/large numbers use vivid band colors.
export function scoreFill(s?: number | null): string {
  if (s == null) return "var(--muted)";
  return s >= 80
    ? "var(--score-high)"
    : s >= 50
      ? "var(--score-mid)"
      : "var(--score-low)";
}
// Small text (<16px) uses AA-safe tones.
export function scoreText(s?: number | null): string {
  if (s == null) return "var(--muted-foreground)";
  return s >= 80
    ? "var(--score-high-text)"
    : s >= 50
      ? "var(--score-mid-text)"
      : "var(--score-low-text)";
}

export type Verdict = { tone: "success" | "warning" | "danger"; label: string };
// Score → audit verdict (Geçti / İnceleme / Başarısız).
export function verdictFor(score?: number | null): Verdict {
  if (score == null) return { tone: "warning", label: "İnceleme" };
  if (score >= 80) return { tone: "success", label: "Geçti" };
  if (score >= 50) return { tone: "warning", label: "İnceleme" };
  return { tone: "danger", label: "Başarısız" };
}
