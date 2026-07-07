"use client";

import * as React from "react";

export interface TranscriptLine {
  role: "rep" | "shopper"; // rep = satış temsilcisi, shopper = AI gizli müşteri
  speaker?: string;
  at?: number; // seconds (optional)
  text: string;
  sentiment?: "positive" | "negative" | "flag";
}

/**
 * Speaker-attributed transcript with optional timestamps and sentiment tints.
 * Mirrors _design-system/components/audit/Transcript.
 */
export function Transcript({
  lines = [],
  activeIndex = -1,
  onLineClick = null,
}: {
  lines?: TranscriptLine[];
  activeIndex?: number;
  onLineClick?: ((i: number, ln: TranscriptLine) => void) | null;
}) {
  const roleMeta = {
    rep: { color: "var(--primary)", label: "Temsilci" },
    shopper: { color: "var(--gray-600)", label: "Gizli müşteri" },
  } as const;
  const hlBg = {
    positive: "var(--hl-positive)",
    negative: "var(--hl-negative)",
    flag: "var(--hl-flag)",
  } as const;
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div className="flex flex-col gap-1">
      {lines.map((ln, i) => {
        const m = roleMeta[ln.role] || roleMeta.shopper;
        const active = i === activeIndex;
        return (
          <div
            key={i}
            onClick={() => onLineClick?.(i, ln)}
            style={{
              display: "grid",
              gridTemplateColumns: "44px 1fr",
              gap: 12,
              padding: "10px 12px",
              borderRadius: "var(--radius-md)",
              background: active ? "var(--accent)" : "transparent",
              boxShadow: active ? "inset 0 0 0 1px var(--primary)" : "none",
              cursor: onLineClick ? "pointer" : "default",
              transition: "background var(--dur-fast)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: "var(--muted-foreground)",
                paddingTop: 2,
              }}
            >
              {typeof ln.at === "number" ? fmt(ln.at) : ""}
            </span>
            <div className="flex flex-col gap-1">
              <span
                className="inline-flex items-center gap-1.5"
                style={{ font: "var(--text-caption)", fontWeight: 600, color: m.color }}
              >
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: m.color }} />
                {ln.speaker || m.label}
              </span>
              <span
                style={{
                  font: "var(--text-body)",
                  color: "var(--foreground)",
                  lineHeight: "var(--lh-relaxed)",
                  background: ln.sentiment ? hlBg[ln.sentiment] : "transparent",
                  borderRadius: 4,
                  padding: ln.sentiment ? "2px 6px" : 0,
                  width: "fit-content",
                  boxDecorationBreak: "clone",
                  WebkitBoxDecorationBreak: "clone",
                }}
              >
                {ln.text}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
