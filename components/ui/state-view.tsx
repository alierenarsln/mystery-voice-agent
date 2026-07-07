"use client";

import * as React from "react";

type Tone = "empty" | "error" | "processing";

/**
 * Centered empty / error / processing placeholder with icon, copy, and action.
 * Mirrors _design-system/components/feedback/StateView.
 */
export function StateView({
  tone = "empty",
  icon = null,
  title,
  description = null,
  action = null,
  compact = false,
}: {
  tone?: Tone;
  icon?: React.ReactNode;
  title: string;
  description?: string | null;
  action?: React.ReactNode;
  compact?: boolean;
}) {
  const tones: Record<Tone, { color: string; bg: string }> = {
    empty: { color: "var(--muted-foreground)", bg: "var(--muted)" },
    error: {
      color: "var(--destructive)",
      bg: "color-mix(in srgb, var(--destructive) 12%, transparent)",
    },
    processing: { color: "var(--primary)", bg: "var(--accent)" },
  };
  const t = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="flex flex-col items-center justify-center text-center gap-3"
      style={{ padding: compact ? "28px 20px" : "52px 24px" }}
    >
      <span
        className="flex items-center justify-center rounded-lg"
        style={{
          width: compact ? 44 : 56,
          height: compact ? 44 : 56,
          background: t.bg,
          color: t.color,
        }}
      >
        {tone === "processing" ? (
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              border: "2.5px solid currentColor",
              borderTopColor: "transparent",
              animation: "mv-spin 0.8s linear infinite",
            }}
          />
        ) : (
          icon
        )}
      </span>
      <div className="flex flex-col gap-1" style={{ maxWidth: 380 }}>
        <span style={{ font: "var(--text-h3)", color: "var(--foreground)" }}>{title}</span>
        {description && (
          <span
            style={{
              font: "var(--text-body)",
              color: "var(--muted-foreground)",
              lineHeight: 1.5,
            }}
          >
            {description}
          </span>
        )}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
