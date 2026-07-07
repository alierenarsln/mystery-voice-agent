"use client";

import * as React from "react";

type Variant = "line" | "block" | "circle";

const shimmer: React.CSSProperties = {
  background:
    "linear-gradient(90deg, var(--muted) 25%, color-mix(in srgb, var(--muted) 55%, var(--background)) 37%, var(--muted) 63%)",
  backgroundSize: "200% 100%",
  animation: "mv-shimmer 1.4s var(--ease-standard) infinite",
};

export function Skeleton({
  variant = "line",
  width,
  height,
  radius,
  style = {},
}: {
  variant?: Variant;
  width?: number | string;
  height?: number | string;
  radius?: string;
  style?: React.CSSProperties;
}) {
  const presets: Record<Variant, React.CSSProperties> = {
    line: { width: width ?? "100%", height: height ?? 12, borderRadius: radius ?? "var(--radius-sm)" },
    block: { width: width ?? "100%", height: height ?? 80, borderRadius: radius ?? "var(--radius-md)" },
    circle: { width: width ?? 36, height: height ?? 36, borderRadius: "50%" },
  };
  return (
    <span
      aria-hidden="true"
      style={{ display: "block", flex: "none", ...presets[variant], ...shimmer, ...style }}
    />
  );
}

/** Prebuilt KPI-tile skeleton (matches KpiCard footprint). */
export function SkeletonCard({ lines = 2 }: { lines?: number }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-surface-card p-5 shadow-sm">
      <Skeleton variant="line" width="45%" height={12} />
      <Skeleton variant="line" width="65%" height={24} />
      {Array.from({ length: Math.max(0, lines - 1) }).map((_, i) => (
        <Skeleton key={i} variant="line" width={`${70 - i * 15}%`} height={10} />
      ))}
    </div>
  );
}
