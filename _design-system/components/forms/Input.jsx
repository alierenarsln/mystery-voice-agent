import React from 'react';

/**
 * Mystery Voice — Input
 * Text field with optional leading icon, label, hint, and error state.
 */
export function Input({
  label = null,
  hint = null,
  error = null,
  leadingIcon = null,
  trailingIcon = null,
  size = 'md',
  disabled = false,
  id,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const heights = { sm: 32, md: 38, lg: 44 };
  const h = heights[size] || 38;
  const invalid = Boolean(error);
  const inputId = id || (label ? `mv-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...containerStyle }}>
      {label && (
        <label htmlFor={inputId} style={{
          font: 'var(--text-label)', color: 'var(--foreground)',
        }}>{label}</label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {leadingIcon && (
          <span style={{ position: 'absolute', left: 12, display: 'flex', color: 'var(--muted-foreground)', pointerEvents: 'none' }}>{leadingIcon}</span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          style={{
            width: '100%', height: h, boxSizing: 'border-box',
            padding: `0 ${trailingIcon ? 38 : 12}px 0 ${leadingIcon ? 36 : 12}px`,
            fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--foreground)',
            background: disabled ? 'var(--muted)' : 'var(--background)',
            border: `1px solid ${invalid ? 'var(--destructive)' : 'var(--input)'}`,
            borderRadius: 'var(--radius-md)', outline: 'none',
            transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
            cursor: disabled ? 'not-allowed' : 'text',
            ...style,
          }}
          onFocus={(e) => { if (!invalid) { e.target.style.borderColor = 'var(--ring)'; e.target.style.boxShadow = 'var(--shadow-focus)'; } rest.onFocus?.(e); }}
          onBlur={(e) => { e.target.style.borderColor = invalid ? 'var(--destructive)' : 'var(--input)'; e.target.style.boxShadow = 'none'; rest.onBlur?.(e); }}
          {...rest}
        />
        {trailingIcon && (
          <span style={{ position: 'absolute', right: 12, display: 'flex', color: 'var(--muted-foreground)' }}>{trailingIcon}</span>
        )}
      </div>
      {(hint || error) && (
        <span style={{ font: 'var(--text-caption)', color: invalid ? 'var(--destructive)' : 'var(--muted-foreground)' }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
