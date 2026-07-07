import React from 'react';

/**
 * Mystery Voice — WaveformPlayer
 * Audio waveform scrubber for call recordings. Visual + interactive stub
 * (drives its own progress on play; no real audio decoding required).
 */
export function WaveformPlayer({
  peaks = null,
  duration = 132,
  playedColor = 'var(--primary)',
  unplayedColor = 'var(--gray-300)',
  markers = [],
  onSeek = null,
  style = {},
}) {
  const bars = React.useMemo(() => peaks || defaultPeaks(64), [peaks]);
  const [progress, setProgress] = React.useState(0); // 0..1
  const [playing, setPlaying] = React.useState(false);
  const raf = React.useRef(null);
  const last = React.useRef(null);

  React.useEffect(() => {
    if (!playing) return;
    const tick = (t) => {
      if (last.current == null) last.current = t;
      const dt = (t - last.current) / 1000;
      last.current = t;
      setProgress((p) => {
        const next = p + dt / duration;
        if (next >= 1) { setPlaying(false); return 1; }
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf.current); last.current = null; };
  }, [playing, duration]);

  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const seekTo = (frac) => { const f = Math.max(0, Math.min(1, frac)); setProgress(f); onSeek?.(f * duration); };

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14, padding: 14,
      background: 'var(--surface-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', ...style,
    }}>
      <button
        onClick={() => { if (progress >= 1) setProgress(0); setPlaying(!playing); }}
        aria-label={playing ? 'Duraklat' : 'Oynat'}
        style={{
          width: 42, height: 42, flex: 'none', borderRadius: '50%', border: 'none',
          background: 'var(--primary)', color: 'var(--primary-foreground)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)',
        }}
      >
        {playing
          ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: 2 }}><path d="M8 5v14l11-7z" /></svg>}
      </button>

      <div
        onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); seekTo((e.clientX - r.left) / r.width); }}
        style={{ position: 'relative', flex: 1, height: 44, display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }}
      >
        {bars.map((h, i) => {
          const played = i / bars.length <= progress;
          return (
            <div key={i} style={{
              flex: 1, height: `${18 + h * 26}px`, borderRadius: 2,
              background: played ? playedColor : unplayedColor,
              transition: 'background var(--dur-fast)',
            }} />
          );
        })}
        {markers.map((m, i) => (
          <div key={`m${i}`} title={m.label} style={{
            position: 'absolute', top: -2, bottom: -2, left: `${(m.at / duration) * 100}%`,
            width: 2, background: m.color || 'var(--warning)', borderRadius: 2,
          }} />
        ))}
      </div>

      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted-foreground)', flex: 'none', minWidth: 84, textAlign: 'right' }}>
        {fmt(progress * duration)} / {fmt(duration)}
      </span>
    </div>
  );
}

function defaultPeaks(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const base = Math.sin(i / 3) * 0.3 + 0.5;
    out.push(Math.max(0.08, Math.min(1, base + (Math.sin(i * 1.7) * 0.25))));
  }
  return out;
}
