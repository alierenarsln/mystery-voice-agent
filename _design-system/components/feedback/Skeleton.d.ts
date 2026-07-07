import React from 'react';

export interface SkeletonProps {
  /** @default "line" */
  variant?: 'line' | 'block' | 'circle';
  width?: number | string;
  height?: number | string;
  radius?: string;
  style?: React.CSSProperties;
}

/** Shimmering loading placeholder. */
export function Skeleton(props: SkeletonProps): JSX.Element;

export interface SkeletonCardProps {
  /** Number of body lines. @default 2 */
  lines?: number;
  style?: React.CSSProperties;
}

/** Card-shaped skeleton matching a KPI/summary tile. */
export function SkeletonCard(props: SkeletonCardProps): JSX.Element;
