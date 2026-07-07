"use client";

import * as React from "react";

/**
 * Radial score gauge (0–100). Color auto-bands high/mid/low.
 * The signature audit visual on the Call Detail screen.
 * Mirrors _design-system/components/metrics/ScoreCircle.
 */
export function ScoreCircle({
  value = 0,
  max = 100,
  size = 132,
  thickness = 10,
  label = null,
  showValue = true,
  color = null,
}: {
  value?: number;
  max?: number;
  size?: number;
  thickness?: number;
  label?: string | null;
  showValue?: boolean;
  color?: string | null;
}) {
  const pct = Math.max(0, Math.min(1, value / max));
  const band =
    value >= 80 ? "var(--score-high)" : value >= 50 ? "var(--score-mid)" : "var(--score-low)";
  const stroke = color || band;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--muted)"
            strokeWidth={thickness}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth={thickness}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset var(--dur-slow) var(--ease-out)" }}
          />
        </svg>
        {showValue && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                fontSize: size * 0.28,
                color: "var(--foreground)",
                lineHeight: 1,
              }}
            >
              {Math.round(value)}
            </span>
            <span
              style={{ font: "var(--text-caption)", color: "var(--muted-foreground)", marginTop: 2 }}
            >
              / {max}
            </span>
          </div>
        )}
      </div>
      {label && (
        <span style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>{label}</span>
      )}
    </div>
  );
}
