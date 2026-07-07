import React from 'react';

/**
 * Mystery Voice — StateView
 * Centered empty / error / no-results placeholder with icon, copy, and action.
 * tone: empty | error | processing
 * Pass an `icon` node (e.g. <Icon name="phone-off" size={26} />).
 */
export function StateView({
  tone = 'empty',
  icon = null,
  title,
  description = null,
  action = null,
  compact = false,
  style = {},
}) {
  const tones = {
    empty:      { color: 'var(--muted-foreground)', bg: 'var(--muted)' },
    error:      { color: 'var(--destructive)',      bg: 'color-mix(in srgb, var(--destructive) 12%, transparent)' },
    processing: { color: 'var(--primary)',          bg: 'var(--accent)' },
  };
  const t = tones[tone] || tones.empty;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', gap: 12, padding: compact ? '28px 20px' : '52px 24px', ...style,
    }}>
      <span style={{
        width: compact ? 44 : 56, height: compact ? 44 : 56, borderRadius: 'var(--radius-lg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: t.bg, color: t.color,
      }}>
        {tone === 'processing'
          ? <span style={{ width: 22, height: 22, borderRadius: '50%', border: '2.5px solid currentColor', borderTopColor: 'transparent', animation: 'mv-spin 0.8s linear infinite' }} />
          : icon}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 380 }}>
        <span style={{ font: 'var(--text-h3)', color: 'var(--foreground)' }}>{title}</span>
        {description && <span style={{ font: 'var(--text-body)', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>{description}</span>}
      </div>
      {action && <div style={{ marginTop: 4 }}>{action}</div>}
    </div>
  );
}
