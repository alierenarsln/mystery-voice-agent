import React from 'react';

/**
 * Mystery Voice — KpiCard
 * Headline metric with label, optional delta (trend), and icon.
 */
export function KpiCard({
  label,
  value,
  unit = null,
  delta = null,
  deltaDirection = 'auto',
  icon = null,
  hint = null,
  style = {},
  ...rest
}) {
  let dir = deltaDirection;
  if (dir === 'auto' && typeof delta === 'number') dir = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  // AA-safe tones for small delta text (see --score-*-text)
  const deltaColor = dir === 'up' ? 'var(--score-high-text)' : dir === 'down' ? 'var(--score-low-text)' : 'var(--muted-foreground)';
  const arrow = dir === 'up' ? 'M7 17 17 7M17 7H9M17 7v8' : dir === 'down' ? 'M7 7l10 10M17 17H9M17 17V9' : 'M5 12h14';

  return (
    <div style={{
      background: 'var(--surface-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20,
      display: 'flex', flexDirection: 'column', gap: 12, ...style,
    }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ font: 'var(--text-label)', color: 'var(--muted-foreground)' }}>{label}</span>
        {icon && (
          <span style={{
            width: 30, height: 30, borderRadius: 'var(--radius-md)', flex: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--accent)', color: 'var(--accent-foreground)',
          }}>{icon}</span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-bold)',
          fontSize: 30, color: 'var(--foreground)', lineHeight: 1, letterSpacing: 'var(--ls-tight)',
        }}>{value}</span>
        {unit && <span style={{ font: 'var(--text-label)', color: 'var(--muted-foreground)' }}>{unit}</span>}
      </div>
      {(delta !== null || hint) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {delta !== null && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: deltaColor, font: 'var(--text-caption)', fontWeight: 'var(--fw-medium)' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={arrow} /></svg>
              {typeof delta === 'number' ? `${delta > 0 ? '+' : ''}${delta}` : delta}
            </span>
          )}
          {hint && <span style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>{hint}</span>}
        </div>
      )}
    </div>
  );
}
