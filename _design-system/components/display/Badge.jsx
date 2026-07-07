import React from 'react';

/**
 * Mystery Voice — Badge
 * Compact status/label pill. Tones map to semantic colors.
 */
export function Badge({
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  dot = false,
  leadingIcon = null,
  style = {},
  children,
  ...rest
}) {
  const tones = {
    neutral: { fg: 'var(--gray-600)',  bg: 'var(--gray-100)',  solid: 'var(--gray-600)',  dot: 'var(--gray-400)' },
    brand:   { fg: 'var(--blue-700)',  bg: 'var(--blue-50)',   solid: 'var(--primary)',   dot: 'var(--primary)' },
    success: { fg: 'var(--green-600)', bg: 'var(--green-50)',  solid: 'var(--green-600)', dot: 'var(--green-600)' },
    warning: { fg: 'var(--amber-600)', bg: 'var(--amber-50)',  solid: 'var(--amber-600)', dot: 'var(--amber-600)' },
    danger:  { fg: 'var(--red-600)',   bg: 'var(--red-50)',    solid: 'var(--red-600)',   dot: 'var(--red-600)' },
  };
  const t = tones[tone] || tones.neutral;
  const sizes = { sm: { pad: '2px 7px', font: 11, h: 18 }, md: { pad: '3px 9px', font: 12, h: 22 } };
  const s = sizes[size] || sizes.md;

  const styles = variant === 'solid'
    ? { background: t.solid, color: '#fff' }
    : variant === 'outline'
    ? { background: 'transparent', color: t.fg, boxShadow: `inset 0 0 0 1px ${t.fg}` }
    : { background: t.bg, color: t.fg };

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, padding: s.pad,
      minHeight: s.h, borderRadius: 'var(--radius-full)',
      fontFamily: 'var(--font-sans)', fontSize: s.font, fontWeight: 'var(--fw-medium)',
      lineHeight: 1, whiteSpace: 'nowrap', ...styles, ...style,
    }} {...rest}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: variant === 'solid' ? '#fff' : t.dot }} />}
      {leadingIcon}
      {children}
    </span>
  );
}
