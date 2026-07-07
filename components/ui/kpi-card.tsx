"use client";

import * as React from "react";

/**
 * Headline metric with label, optional delta (trend), and icon.
 * Mirrors _design-system/components/metrics/KpiCard.
 */
export function KpiCard({
  label,
  value,
  unit = null,
  delta = null,
  deltaDirection = "auto",
  icon = null,
  hint = null,
}: {
  label: string;
  value: React.ReactNode;
  unit?: string | null;
  delta?: number | string | null;
  deltaDirection?: "auto" | "up" | "down" | "flat";
  icon?: React.ReactNode;
  hint?: string | null;
}) {
  let dir = deltaDirection;
  if (dir === "auto" && typeof delta === "number")
    dir = delta > 0 ? "up" : delta < 0 ? "down" : "flat";
  const deltaColor =
    dir === "up"
      ? "var(--score-high-text)"
      : dir === "down"
        ? "var(--score-low-text)"
        : "var(--muted-foreground)";
  const arrow =
    dir === "up"
      ? "M7 17 17 7M17 7H9M17 7v8"
      : dir === "down"
        ? "M7 7l10 10M17 17H9M17 17V9"
        : "M5 12h14";

  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-surface-card p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>{label}</span>
        {icon && (
          <span
            className="flex items-center justify-center rounded-md"
            style={{
              width: 30,
              height: 30,
              background: "var(--accent)",
              color: "var(--accent-foreground)",
            }}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 30,
            color: "var(--foreground)",
            lineHeight: 1,
            letterSpacing: "var(--ls-tight)",
          }}
        >
          {value}
        </span>
        {unit && (
          <span style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>{unit}</span>
        )}
      </div>
      {(delta !== null || hint) && (
        <div className="flex items-center gap-1.5">
          {delta !== null && (
            <span
              className="inline-flex items-center gap-1"
              style={{ color: deltaColor, font: "var(--text-caption)", fontWeight: 500 }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={arrow} />
              </svg>
              {typeof delta === "number" ? `${delta > 0 ? "+" : ""}${delta}` : delta}
            </span>
          )}
          {hint && (
            <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
              {hint}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
