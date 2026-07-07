import React from 'react';

/**
 * Mystery Voice — Skeleton
 * Loading placeholder with a subtle left-to-right shimmer.
 * variant: line | block | circle. Compose several for a skeleton screen.
 */
export function Skeleton({ variant = 'line', width, height, radius, style = {} }) {
  const presets = {
    line:   { width: width || '100%', height: height || 12, radius: radius || 'var(--radius-sm)' },
    block:  { width: width || '100%', height: height || 80, radius: radius || 'var(--radius-md)' },
    circle: { width: width || 36, height: height || 36, radius: '50%' },
  };
  const p = presets[variant] || presets.line;
  return (
    <span aria-hidden="true" style={{
      display: 'block', width: p.width, height: p.height, borderRadius: p.radius, flex: 'none',
      background: 'linear-gradient(90deg, var(--muted) 25%, color-mix(in srgb, var(--muted) 55%, var(--background)) 37%, var(--muted) 63%)',
      backgroundSize: '200% 100%', animation: 'mv-shimmer 1.4s var(--ease-standard) infinite',
      ...style,
    }} />
  );
}

/** Prebuilt KPI-tile skeleton (matches KpiCard footprint). */
export function SkeletonCard({ lines = 2, style = {} }) {
  return (
    <div style={{
      background: 'var(--surface-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20,
      display: 'flex', flexDirection: 'column', gap: 12, ...style,
    }}>
      <Skeleton variant="line" width="45%" height={12} />
      <Skeleton variant="line" width="65%" height={24} />
      {Array.from({ length: Math.max(0, lines - 1) }).map((_, i) => (
        <Skeleton key={i} variant="line" width={`${70 - i * 15}%`} height={10} />
      ))}
    </div>
  );
}
