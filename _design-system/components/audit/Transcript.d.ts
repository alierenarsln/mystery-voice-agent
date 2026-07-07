import React from 'react';

export interface TranscriptLine {
  /** Display name; falls back to the role label. */
  speaker?: string;
  /** 'agent' = sales rep, 'shopper' = AI mystery shopper. */
  role: 'agent' | 'shopper';
  /** Timestamp in seconds. */
  at: number;
  text: string;
  /** Highlight tint for scored moments. */
  sentiment?: 'positive' | 'negative' | 'flag';
}

export interface TranscriptProps {
  lines: TranscriptLine[];
  /** Index of the currently-playing line (highlighted). */
  activeIndex?: number;
  onLineClick?: (index: number, line: TranscriptLine) => void;
  style?: React.CSSProperties;
}

/**
 * Speaker-attributed transcript with timestamps and sentiment highlights.
 * @startingPoint section="Audit" subtitle="Colored call transcript" viewport="700x300"
 */
export function Transcript(props: TranscriptProps): JSX.Element;
