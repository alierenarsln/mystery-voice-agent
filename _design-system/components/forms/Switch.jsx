import React from 'react';

/**
 * Mystery Voice — Switch
 * On/off toggle. Controlled or uncontrolled.
 */
export function Switch({
  checked,
  defaultChecked,
  onChange,
  label = null,
  disabled = false,
  size = 'md',
  id,
  style = {},
  ...rest
}) {
  const [internal, setInternal] = React.useState(Boolean(defaultChecked));
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internal;
  const dims = size === 'sm' ? { w: 34, h: 20, k: 14 } : { w: 42, h: 24, k: 18 };
  const swId = id || (label ? `mv-sw-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);

  const toggle = (e) => {
    if (disabled) return;
    if (!isControlled) setInternal(!isOn);
    onChange?.(!isOn, e);
  };

  return (
    <label htmlFor={swId} style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.55 : 1,
      font: 'var(--text-body)', color: 'var(--foreground)', userSelect: 'none', ...style,
    }}>
      <span
        role="switch" aria-checked={isOn} id={swId} tabIndex={disabled ? -1 : 0}
        onClick={toggle}
        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(e); } }}
        style={{
          position: 'relative', width: dims.w, height: dims.h, flex: 'none',
          borderRadius: 'var(--radius-full)',
          background: isOn ? 'var(--primary)' : 'var(--gray-300)',
          transition: 'background var(--dur-base) var(--ease-standard)', outline: 'none',
        }}
        onFocus={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-focus)'; }}
        onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
        {...rest}
      >
        <span style={{
          position: 'absolute', top: (dims.h - dims.k) / 2,
          left: isOn ? dims.w - dims.k - (dims.h - dims.k) / 2 : (dims.h - dims.k) / 2,
          width: dims.k, height: dims.k, borderRadius: '50%', background: '#fff',
          boxShadow: 'var(--shadow-sm)', transition: 'left var(--dur-base) var(--ease-standard)',
        }} />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
