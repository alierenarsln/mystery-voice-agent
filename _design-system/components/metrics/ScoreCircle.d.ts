import React from 'react';

export interface ScoreCircleProps {
  /** Current score. */
  value: number;
  /** @default 100 */
  max?: number;
  /** Diameter in px. @default 132 */
  size?: number;
  /** Ring width in px. @default 10 */
  thickness?: number;
  label?: React.ReactNode;
  /** @default true */
  showValue?: boolean;
  /** Override the auto score-band color (>=80 high, >=50 mid, else low). */
  color?: string;
  style?: React.CSSProperties;
}

/**
 * Radial score gauge — the signature audit visual on Call Detail.
 * @startingPoint section="Metrics" subtitle="Radial 0–100 score gauge" viewport="700x220"
 */
export function ScoreCircle(props: ScoreCircleProps): JSX.Element;
