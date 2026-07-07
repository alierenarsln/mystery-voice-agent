import React from 'react';

/**
 * Mystery Voice — Tooltip
 * Hover/focus tooltip. Wraps a single trigger child.
 */
export function Tooltip({ content, side = 'top', children, style = {} }) {
  const [open, setOpen] = React.useState(false);
  const pos = {
    top:    { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8 },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 8 },
    left:   { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: 8 },
    right:  { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: 8 },
  };
  return (
    <span
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span role="tooltip" style={{
          position: 'absolute', zIndex: 900, ...pos[side],
          background: 'var(--navy-900)', color: '#fff',
          padding: '6px 10px', borderRadius: 'var(--radius-sm)',
          font: 'var(--text-caption)', whiteSpace: 'nowrap', pointerEvents: 'none',
          boxShadow: 'var(--shadow-md)', animation: 'mv-fade-in var(--dur-fast) var(--ease-standard)',
          ...style,
        }}>{content}</span>
      )}
    </span>
  );
}
