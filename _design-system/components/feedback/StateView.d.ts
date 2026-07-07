import React from 'react';

export interface StateViewProps {
  /** @default "empty" */
  tone?: 'empty' | 'error' | 'processing';
  /** Icon node (ignored for tone="processing", which shows a spinner). */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Action node, e.g. a Button. */
  action?: React.ReactNode;
  /** Tighter padding for in-card placeholders. */
  compact?: boolean;
  style?: React.CSSProperties;
}

/**
 * Centered empty / error / processing placeholder.
 * @startingPoint section="Feedback" subtitle="Empty, error & processing states" viewport="700x320"
 */
export function StateView(props: StateViewProps): JSX.Element;
