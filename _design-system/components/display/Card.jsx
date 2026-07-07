import React from 'react';

/**
 * Mystery Voice — Card
 * Surface container with optional header (title/description/action) and footer.
 */
export function Card({
  title = null,
  description = null,
  action = null,
  footer = null,
  padding = 20,
  interactive = false,
  style = {},
  bodyStyle = {},
  children,
  ...rest
}) {
  const hasHeader = title || description || action;
  return (
    <div
      style={{
        background: 'var(--surface-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        transition: interactive ? 'box-shadow var(--dur-base), transform var(--dur-base)' : 'none',
        cursor: interactive ? 'pointer' : 'default',
        ...style,
      }}
      onMouseEnter={interactive ? (e) => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; } : undefined}
      onMouseLeave={interactive ? (e) => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; } : undefined}
      {...rest}
    >
      {hasHeader && (
        <div style={{
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          gap: 12, padding: `${padding}px ${padding}px 0`,
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {title && <div style={{ font: 'var(--text-h3)', color: 'var(--card-foreground)' }}>{title}</div>}
            {description && <div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>{description}</div>}
          </div>
          {action && <div style={{ flex: 'none' }}>{action}</div>}
        </div>
      )}
      <div style={{ padding, ...bodyStyle }}>{children}</div>
      {footer && (
        <div style={{
          padding: `0 ${padding}px ${padding}px`, borderTop: '1px solid var(--border)',
          marginTop: -4, paddingTop: 16,
        }}>{footer}</div>
      )}
    </div>
  );
}
