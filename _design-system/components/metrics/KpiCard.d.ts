import React from 'react';

export interface KpiCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Suffix unit, e.g. "%", "çağrı". */
  unit?: React.ReactNode;
  /** Trend delta — number (auto-signed) or node. */
  delta?: number | React.ReactNode;
  /** @default "auto" (derived from numeric delta sign) */
  deltaDirection?: 'up' | 'down' | 'flat' | 'auto';
  icon?: React.ReactNode;
  /** Small caption after the delta, e.g. "vs. geçen ay". */
  hint?: React.ReactNode;
}

/**
 * Headline metric tile for the Overview KPI row.
 * @startingPoint section="Metrics" subtitle="KPI tile with trend delta" viewport="700x150"
 */
export function KpiCard(props: KpiCardProps): JSX.Element;
