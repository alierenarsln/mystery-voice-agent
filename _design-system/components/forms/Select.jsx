import React from 'react';

/**
 * Mystery Voice — Select
 * Native select styled to match Input, with custom chevron.
 */
export function Select({
  label = null,
  hint = null,
  error = null,
  options = [],
  size = 'md',
  disabled = false,
  placeholder = null,
  id,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const heights = { sm: 32, md: 38, lg: 44 };
  const h = heights[size] || 38;
  const invalid = Boolean(error);
  const selectId = id || (label ? `mv-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...containerStyle }}>
      {label && (
        <label htmlFor={selectId} style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>{label}</label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <select
          id={selectId}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          style={{
            width: '100%', height: h, boxSizing: 'border-box',
            padding: '0 34px 0 12px', appearance: 'none', WebkitAppearance: 'none',
            fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--foreground)',
            background: disabled ? 'var(--muted)' : 'var(--background)',
            border: `1px solid ${invalid ? 'var(--destructive)' : 'var(--input)'}`,
            borderRadius: 'var(--radius-md)', outline: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
            transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
            ...style,
          }}
          onFocus={(e) => { if (!invalid) { e.target.style.borderColor = 'var(--ring)'; e.target.style.boxShadow = 'var(--shadow-focus)'; } rest.onFocus?.(e); }}
          onBlur={(e) => { e.target.style.borderColor = invalid ? 'var(--destructive)' : 'var(--input)'; e.target.style.boxShadow = 'none'; rest.onBlur?.(e); }}
          {...rest}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((o) => {
            const value = typeof o === 'string' ? o : o.value;
            const label = typeof o === 'string' ? o : o.label;
            return <option key={value} value={value}>{label}</option>;
          })}
        </select>
        <span aria-hidden="true" style={{
          position: 'absolute', right: 12, pointerEvents: 'none', color: 'var(--muted-foreground)',
          display: 'flex',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </div>
      {(hint || error) && (
        <span style={{ font: 'var(--text-caption)', color: invalid ? 'var(--destructive)' : 'var(--muted-foreground)' }}>{error || hint}</span>
      )}
    </div>
  );
}
