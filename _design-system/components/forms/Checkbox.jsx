import React from 'react';

/**
 * Mystery Voice — Checkbox
 * Controlled or uncontrolled checkbox with optional label.
 */
export function Checkbox({
  checked,
  defaultChecked,
  onChange,
  label = null,
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [internal, setInternal] = React.useState(Boolean(defaultChecked));
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internal;
  const boxId = id || (label ? `mv-cb-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);

  const toggle = (e) => {
    if (disabled) return;
    if (!isControlled) setInternal(!isOn);
    onChange?.(!isOn, e);
  };

  return (
    <label htmlFor={boxId} style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.55 : 1,
      font: 'var(--text-body)', color: 'var(--foreground)', userSelect: 'none', ...style,
    }}>
      <span
        role="checkbox" aria-checked={isOn} id={boxId} tabIndex={disabled ? -1 : 0}
        onClick={toggle}
        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(e); } }}
        style={{
          width: 18, height: 18, flex: 'none', borderRadius: 5,
          border: `1.5px solid ${isOn ? 'var(--primary)' : 'var(--input)'}`,
          background: isOn ? 'var(--primary)' : 'var(--background)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background var(--dur-fast), border-color var(--dur-fast)', outline: 'none',
        }}
        onFocus={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-focus)'; }}
        onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
        {...rest}
      >
        {isOn && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--primary-foreground)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        )}
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
