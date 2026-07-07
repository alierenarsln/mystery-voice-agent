import React from 'react';

export interface WaveformMarker {
  /** Seconds into the recording. */
  at: number;
  label?: string;
  color?: string;
}

export interface WaveformPlayerProps {
  /** Bar heights 0..1. Omit for a generated placeholder waveform. */
  peaks?: number[];
  /** Total length in seconds. @default 132 */
  duration?: number;
  playedColor?: string;
  unplayedColor?: string;
  /** Vertical flag markers, e.g. flagged moments. */
  markers?: WaveformMarker[];
  /** Called with the seek position in seconds. */
  onSeek?: (seconds: number) => void;
  style?: React.CSSProperties;
}

/**
 * Audio waveform scrubber for call recordings (visual/interactive stub).
 * @startingPoint section="Audit" subtitle="Waveform audio scrubber" viewport="700x120"
 */
export function WaveformPlayer(props: WaveformPlayerProps): JSX.Element;
