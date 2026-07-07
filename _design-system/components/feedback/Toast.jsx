import React from 'react';

/**
 * Mystery Voice — Toast
 * Single notification bar. Compose your own stack/queue around it.
 * tone: info | success | warning | danger
 */
export function Toast({ tone = 'info', title, description = null, onClose = null, style = {} }) {
  const tones = {
    info:    { color: 'var(--primary)',  icon: 'M12 16v-4M12 8h.01', ring: 'var(--primary)' },
    success: { color: 'var(--success)',  icon: 'M20 6 9 17l-5-5',    ring: 'var(--success)' },
    warning: { color: 'var(--warning)',  icon: 'M12 9v4M12 17h.01',  ring: 'var(--warning)' },
    danger:  { color: 'var(--destructive)', icon: 'M18 6 6 18M6 6l12 12', ring: 'var(--destructive)' },
  };
  const t = tones[tone] || tones.info;
  return (
    <div role="status" style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, width: 360, maxWidth: '100%',
      padding: '14px 16px', background: 'var(--popover)', color: 'var(--popover-foreground)',
      border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)', animation: 'mv-pop-in var(--dur-base) var(--ease-out)', ...style,
    }}>
      <span style={{
        width: 26, height: 26, flex: 'none', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'color-mix(in srgb, ' + t.color + ' 14%, transparent)', color: t.color,
      }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {tone === 'info' || tone === 'warning'
            ? <><circle cx="12" cy="12" r="9" /><path d={t.icon} /></>
            : <path d={t.icon} />}
        </svg>
      </span>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ font: 'var(--text-label)', fontWeight: 'var(--fw-semibold)', color: 'var(--foreground)' }}>{title}</span>
        {description && <span style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>{description}</span>}
      </div>
      {onClose && (
        <button onClick={onClose} aria-label="Kapat" style={{
          border: 'none', background: 'transparent', color: 'var(--muted-foreground)', cursor: 'pointer',
          padding: 2, display: 'flex', flex: 'none',
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      )}
    </div>
  );
}
