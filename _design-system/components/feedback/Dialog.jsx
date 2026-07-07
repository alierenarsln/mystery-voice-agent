import React from 'react';

/**
 * Mystery Voice — Dialog
 * Centered modal with overlay. Controlled via `open` + `onClose`.
 */
export function Dialog({
  open = false,
  onClose = null,
  title = null,
  description = null,
  footer = null,
  width = 480,
  closeButton = true,
  children,
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000, display: 'flex',
        alignItems: 'center', justifyContent: 'center', padding: 20,
        background: 'rgba(11,30,63,0.45)', backdropFilter: 'blur(2px)',
        animation: 'mv-fade-in var(--dur-base) var(--ease-standard)',
      }}
    >
      <div
        role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: width, background: 'var(--popover)',
          color: 'var(--popover-foreground)', borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)',
          animation: 'mv-pop-in var(--dur-base) var(--ease-out)', overflow: 'hidden',
        }}
      >
        {(title || closeButton) && (
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '20px 22px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {title && <div style={{ font: 'var(--text-h3)', color: 'var(--foreground)' }}>{title}</div>}
              {description && <div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>{description}</div>}
            </div>
            {closeButton && (
              <button onClick={onClose} aria-label="Kapat" style={{
                width: 30, height: 30, flex: 'none', borderRadius: 'var(--radius-md)', border: 'none',
                background: 'transparent', color: 'var(--muted-foreground)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--muted)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            )}
          </div>
        )}
        <div style={{ padding: '16px 22px', font: 'var(--text-body)', color: 'var(--foreground)' }}>{children}</div>
        {footer && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '0 22px 20px' }}>{footer}</div>
        )}
      </div>
    </div>
  );
}
