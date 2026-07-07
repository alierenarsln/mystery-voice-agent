import React from 'react';

/**
 * Mystery Voice — Button
 * Variants: primary | secondary | outline | ghost | destructive | link
 * Sizes: sm | md | lg | icon
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leadingIcon = null,
  trailingIcon = null,
  fullWidth = false,
  type = 'button',
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm:   { height: 32, padding: '0 12px', font: 13, gap: 6, radius: 'var(--radius-md)' },
    md:   { height: 38, padding: '0 16px', font: 14, gap: 8, radius: 'var(--radius-md)' },
    lg:   { height: 44, padding: '0 20px', font: 15, gap: 8, radius: 'var(--radius-lg)' },
    icon: { height: 38, padding: '0', font: 14, gap: 0, radius: 'var(--radius-md)', width: 38 },
  };
  const variants = {
    primary: {
      background: 'var(--primary)', color: 'var(--primary-foreground)',
      border: '1px solid transparent', boxShadow: 'var(--shadow-xs)',
    },
    secondary: {
      background: 'var(--secondary)', color: 'var(--secondary-foreground)',
      border: '1px solid transparent',
    },
    outline: {
      background: 'transparent', color: 'var(--foreground)',
      border: '1px solid var(--border)',
    },
    ghost: {
      background: 'transparent', color: 'var(--foreground)',
      border: '1px solid transparent',
    },
    destructive: {
      background: 'var(--destructive)', color: 'var(--destructive-foreground)',
      border: '1px solid transparent', boxShadow: 'var(--shadow-xs)',
    },
    link: {
      background: 'transparent', color: 'var(--primary)',
      border: '1px solid transparent', textDecoration: 'underline', textUnderlineOffset: 3,
    },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: s.gap, height: s.height, width: s.width || (fullWidth ? '100%' : 'auto'),
        padding: s.padding, borderRadius: s.radius,
        fontFamily: 'var(--font-sans)', fontSize: s.font, fontWeight: 'var(--fw-medium)',
        lineHeight: 1, cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.55 : 1, whiteSpace: 'nowrap',
        transition: 'background var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast), opacity var(--dur-fast)',
        ...v, ...style,
      }}
      {...rest}
    >
      {loading && <Spinner />}
      {!loading && leadingIcon}
      {children && <span>{children}</span>}
      {!loading && trailingIcon}
    </button>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 14, height: 14, borderRadius: '50%',
        border: '2px solid currentColor', borderTopColor: 'transparent',
        display: 'inline-block', animation: 'mv-spin 0.7s linear infinite',
      }}
    />
  );
}
