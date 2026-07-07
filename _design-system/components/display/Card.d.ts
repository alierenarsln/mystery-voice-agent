import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned header slot (e.g. a menu button or filter). */
  action?: React.ReactNode;
  footer?: React.ReactNode;
  /** Inner padding in px. @default 20 */
  padding?: number;
  /** Adds hover elevation + pointer cursor. */
  interactive?: boolean;
  bodyStyle?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Surface container with optional header and footer.
 * @startingPoint section="Layout" subtitle="Content surface with header/footer" viewport="700x260"
 */
export function Card(props: CardProps): JSX.Element;
