import React from 'react';

/**
 * Mystery Voice — Icon
 * Thin wrapper over the Lucide icon set (the same family shadcn/ui uses).
 * Requires the Lucide UMD script to be loaded on the page (CDN):
 *   <script src="https://unpkg.com/lucide@latest"></script>
 * It reads window.lucide.icons and renders an inline <svg>, so it survives
 * React re-renders (unlike the data-lucide + createIcons() approach).
 *
 * name: PascalCase or kebab-case Lucide name, e.g. "Phone" / "phone".
 */
export function Icon({ name, size = 18, strokeWidth = 2, color = 'currentColor', style = {}, ...rest }) {
  const pascal = toPascal(name);
  const lucide = typeof window !== 'undefined' ? window.lucide : null;
  const node = lucide && lucide.icons ? (lucide.icons[pascal] || lucide.icons[name]) : null;

  const baseStyle = {
    display: 'inline-block', width: size, height: size, flex: 'none',
    verticalAlign: 'middle', ...style,
  };

  if (!node) {
    // Fallback: neutral placeholder box (keeps layout stable if Lucide missing)
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} style={baseStyle} aria-hidden="true" {...rest}>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke={color} strokeWidth="1.5" opacity="0.35" />
      </svg>
    );
  }

  const children = Array.isArray(node) ? node : (node.children || []);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
      width={size} height={size} fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      style={baseStyle} aria-hidden="true" {...rest}
    >
      {children.map((child, i) => {
        const [tag, attrs] = child;
        return React.createElement(tag, { key: i, ...attrs });
      })}
    </svg>
  );
}

function toPascal(name) {
  if (!name) return '';
  return String(name)
    .replace(/(^|[-_ ])(\w)/g, (_, __, c) => c.toUpperCase());
}
