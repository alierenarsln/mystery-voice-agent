import React from 'react';

/**
 * Mystery Voice — ScoreCircle
 * Radial score gauge (0–100). Color auto-bands: high / mid / low, or override.
 * The signature audit visual on the Call Detail screen.
 */
export function ScoreCircle({
  value = 0,
  max = 100,
  size = 132,
  thickness = 10,
  label = null,
  showValue = true,
  color = null,
  style = {},
}) {
  const pct = Math.max(0, Math.min(1, value / max));
  const band = value >= 80 ? 'var(--score-high)' : value >= 50 ? 'var(--score-mid)' : 'var(--score-low)';
  const stroke = color || band;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8, ...style }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={thickness} />
          <circle
            cx={size / 2} cy={size / 2} r={r} fill="none" stroke={stroke} strokeWidth={thickness}
            strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset var(--dur-slow) var(--ease-out)' }}
          />
        </svg>
        {showValue && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontWeight: 'var(--fw-semibold)',
              fontSize: size * 0.28, color: 'var(--foreground)', lineHeight: 1,
            }}>{Math.round(value)}</span>
            <span style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)', marginTop: 2 }}>/ {max}</span>
          </div>
        )}
      </div>
      {label && <span style={{ font: 'var(--text-label)', color: 'var(--muted-foreground)' }}>{label}</span>}
    </div>
  );
}
