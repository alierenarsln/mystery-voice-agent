import React from 'react';

/**
 * Mystery Voice — Transcript
 * Speaker-attributed call transcript with timestamps and sentiment highlights.
 * lines: [{ speaker, role, at, text, sentiment }]
 *   role: 'agent' (satış temsilcisi) | 'shopper' (AI gizli müşteri)
 *   sentiment: 'positive' | 'negative' | 'flag' | undefined
 */
export function Transcript({ lines = [], activeIndex = -1, onLineClick = null, style = {} }) {
  const roleMeta = {
    agent:   { color: 'var(--primary)',  bg: 'var(--accent)',    label: 'Temsilci' },
    shopper: { color: 'var(--gray-600)', bg: 'var(--gray-100)',  label: 'Gizli müşteri' },
  };
  const hlBg = { positive: 'var(--hl-positive)', negative: 'var(--hl-negative)', flag: 'var(--hl-flag)' };
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, ...style }}>
      {lines.map((ln, i) => {
        const m = roleMeta[ln.role] || roleMeta.shopper;
        const active = i === activeIndex;
        return (
          <div
            key={i}
            onClick={() => onLineClick?.(i, ln)}
            style={{
              display: 'grid', gridTemplateColumns: '48px 1fr', gap: 12,
              padding: '10px 12px', borderRadius: 'var(--radius-md)',
              background: active ? 'var(--accent)' : 'transparent',
              boxShadow: active ? 'inset 0 0 0 1px var(--primary)' : 'none',
              cursor: onLineClick ? 'pointer' : 'default',
              transition: 'background var(--dur-fast)',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted-foreground)', paddingTop: 2 }}>{fmt(ln.at)}</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                font: 'var(--text-caption)', fontWeight: 'var(--fw-semibold)', color: m.color,
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: m.color }} />
                {ln.speaker || m.label}
              </span>
              <span style={{
                font: 'var(--text-body)', color: 'var(--foreground)', lineHeight: 'var(--lh-relaxed)',
                background: ln.sentiment ? hlBg[ln.sentiment] : 'transparent',
                borderRadius: 4, padding: ln.sentiment ? '2px 6px' : 0, width: 'fit-content',
                boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
              }}>{ln.text}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
