import React from 'react';

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  /** Lucide icon name, PascalCase or kebab-case (e.g. "Phone" / "phone-call"). */
  name: string;
  /** px. @default 18 */
  size?: number;
  /** @default 2 */
  strokeWidth?: number;
  /** @default "currentColor" */
  color?: string;
}

/**
 * Inline SVG icon backed by the Lucide set (shadcn's icon family).
 * Requires the Lucide UMD script on the page.
 */
export function Icon(props: IconProps): JSX.Element;
