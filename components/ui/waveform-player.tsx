"use client";

import * as React from "react";

function defaultPeaks(n: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const base = Math.sin(i / 3) * 0.3 + 0.5;
    out.push(Math.max(0.08, Math.min(1, base + Math.sin(i * 1.7) * 0.25)));
  }
  return out;
}

/**
 * Audio waveform scrubber for real call recordings. Drives a hidden <audio>
 * element; the bar chart is decorative and fills to playback progress.
 * Mirrors _design-system/components/audit/WaveformPlayer (wired to real audio).
 */
export function WaveformPlayer({
  src,
  peaks = null,
  markers = [],
}: {
  src?: string | null;
  peaks?: number[] | null;
  markers?: { at: number; label?: string; color?: string }[];
}) {
  const bars = React.useMemo(() => peaks || defaultPeaks(64), [peaks]);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [current, setCurrent] = React.useState(0);
  const [duration, setDuration] = React.useState(0);

  const fmt = (s: number) =>
    Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
  const progress = duration > 0 ? current / duration : 0;

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) a.pause();
    else a.play().catch(() => {});
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const a = audioRef.current;
    if (!a || !duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    a.currentTime = frac * duration;
  }

  return (
    <div className="flex items-center gap-3.5 rounded-lg border bg-surface-card p-3.5 shadow-sm">
      <audio
        ref={audioRef}
        src={src ?? undefined}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <button
        onClick={toggle}
        disabled={!src}
        aria-label={playing ? "Duraklat" : "Oynat"}
        className="flex items-center justify-center rounded-full shadow-sm disabled:opacity-40"
        style={{
          width: 42,
          height: 42,
          flex: "none",
          border: "none",
          background: "var(--primary)",
          color: "var(--primary-foreground)",
          cursor: src ? "pointer" : "not-allowed",
        }}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: 2 }}>
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <div
        onClick={seek}
        className="relative flex flex-1 items-center gap-0.5"
        style={{ height: 44, cursor: src ? "pointer" : "default" }}
      >
        {bars.map((h, i) => {
          const played = i / bars.length <= progress;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${18 + h * 26}px`,
                borderRadius: 2,
                background: played ? "var(--primary)" : "var(--gray-300)",
                transition: "background var(--dur-fast)",
              }}
            />
          );
        })}
        {markers.map((m, i) => (
          <div
            key={`m${i}`}
            title={m.label}
            style={{
              position: "absolute",
              top: -2,
              bottom: -2,
              left: `${duration ? (m.at / duration) * 100 : 0}%`,
              width: 2,
              background: m.color || "var(--warning)",
              borderRadius: 2,
            }}
          />
        ))}
      </div>

      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--muted-foreground)",
          flex: "none",
          minWidth: 84,
          textAlign: "right",
        }}
      >
        {fmt(current)} / {fmt(duration)}
      </span>
    </div>
  );
}
