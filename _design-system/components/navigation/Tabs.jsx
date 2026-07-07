import React from 'react';

/**
 * Mystery Voice — Tabs
 * items: [{ value, label, icon?, badge? }]
 * Controlled (value + onChange) or uncontrolled (defaultValue).
 */
export function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'underline',
  style = {},
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = (v) => { if (value === undefined) setInternal(v); onChange?.(v); };

  const isPill = variant === 'pill';
  return (
    <div style={{
      display: 'inline-flex', gap: isPill ? 4 : 2,
      background: isPill ? 'var(--muted)' : 'transparent',
      padding: isPill ? 4 : 0, borderRadius: isPill ? 'var(--radius-md)' : 0,
      borderBottom: isPill ? 'none' : '1px solid var(--border)', ...style,
    }}>
      {items.map((it) => {
        const on = it.value === active;
        return (
          <button
            key={it.value} onClick={() => select(it.value)}
            role="tab" aria-selected={on}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: isPill ? '7px 14px' : '9px 12px',
              border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
              fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 'var(--fw-medium)',
              color: on ? (isPill ? 'var(--foreground)' : 'var(--primary)') : 'var(--muted-foreground)',
              background: isPill ? (on ? 'var(--surface-card)' : 'transparent') : 'transparent',
              borderRadius: isPill ? 'var(--radius-sm)' : 0,
              boxShadow: isPill && on ? 'var(--shadow-xs)' : 'none',
              borderBottom: isPill ? 'none' : `2px solid ${on ? 'var(--primary)' : 'transparent'}`,
              marginBottom: isPill ? 0 : -1,
              transition: 'color var(--dur-fast), background var(--dur-fast)',
            }}
          >
            {it.icon}
            {it.label}
            {it.badge != null && (
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600,
                padding: '1px 6px', borderRadius: 'var(--radius-full)',
                background: on ? 'var(--accent)' : 'var(--muted)', color: on ? 'var(--accent-foreground)' : 'var(--muted-foreground)',
              }}>{it.badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
