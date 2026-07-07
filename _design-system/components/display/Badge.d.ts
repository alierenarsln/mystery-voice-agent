import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic color. @default "neutral" */
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  /** @default "soft" */
  variant?: 'soft' | 'solid' | 'outline';
  /** @default "md" */
  size?: 'sm' | 'md';
  /** Show a leading status dot. */
  dot?: boolean;
  leadingIcon?: React.ReactNode;
  children?: React.ReactNode;
}

/** Compact status/label pill. */
export function Badge(props: BadgeProps): JSX.Element;
