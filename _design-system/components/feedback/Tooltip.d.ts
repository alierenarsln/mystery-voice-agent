import React from 'react';

export interface TooltipProps {
  content: React.ReactNode;
  /** @default "top" */
  side?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/** Hover/focus tooltip wrapping a single trigger element. */
export function Tooltip(props: TooltipProps): JSX.Element;
