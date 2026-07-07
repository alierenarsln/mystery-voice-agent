import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "outline";

const toneStyle: Record<BadgeTone, { bg: string; fg: string; dot: string }> = {
  neutral: { bg: "var(--muted)", fg: "var(--muted-foreground)", dot: "var(--gray-400)" },
  info: { bg: "var(--accent)", fg: "var(--accent-foreground)", dot: "var(--primary)" },
  success: {
    bg: "color-mix(in srgb, var(--success) 14%, transparent)",
    fg: "var(--score-high-text)",
    dot: "var(--success)",
  },
  warning: {
    bg: "color-mix(in srgb, var(--warning) 16%, transparent)",
    fg: "var(--score-mid-text)",
    dot: "var(--warning)",
  },
  danger: {
    bg: "color-mix(in srgb, var(--destructive) 14%, transparent)",
    fg: "var(--score-low-text)",
    dot: "var(--destructive)",
  },
  outline: { bg: "transparent", fg: "var(--foreground)", dot: "var(--gray-400)" },
};

export function Badge({
  tone = "neutral",
  dot = false,
  className,
  children,
  style,
  ...rest
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone; dot?: boolean }) {
  const t = toneStyle[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tone === "outline" && "border"
      )}
      style={{ background: t.bg, color: t.fg, ...style }}
      {...rest}
    >
      {dot && (
        <span
          style={{ width: 6, height: 6, borderRadius: "50%", background: t.dot, flex: "none" }}
        />
      )}
      {children}
    </span>
  );
}
