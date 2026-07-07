"use client";

import * as React from "react";

/** Continuous soft waveform (decorative). Static under reduced-motion. */
export function WaveformHero({ bars = 44 }: { bars?: number }) {
  const heights = React.useMemo(
    () => Array.from({ length: bars }, (_, i) => 0.35 + Math.abs(Math.sin(i / 2.4)) * 0.65),
    [bars]
  );
  return (
    <div className="flex items-center gap-1" style={{ height: 64 }} aria-hidden="true">
      {heights.map((h, i) => (
        <div
          key={i}
          className="mv-wave-bar"
          style={{
            flex: 1,
            height: `${h * 100}%`,
            borderRadius: 3,
            background: i % 3 === 0 ? "var(--primary)" : "var(--blue-500)",
            transformOrigin: "center",
            animation: `mv-wave ${1.6 + (i % 5) * 0.12}s var(--ease-standard) ${i * 40}ms infinite`,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  );
}

/** Counts from 0 to `to` once when mounted / scrolled into view. */
export function ScoreCounter({ to = 92, duration = 1400 }: { to?: number; duration?: number }) {
  const [val, setVal] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVal(to);
      return;
    }
    let raf = 0;
    let start = 0;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const step = (ts: number) => {
          if (!start) start = ts;
          const p = Math.min(1, (ts - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * to));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>
      {val}
    </span>
  );
}

/** The floating audit card shown in the hero. Static data. */
export function HeroAuditCard() {
  const rows = [
    { label: "Karşılama", score: 96 },
    { label: "İhtiyaç analizi", score: 88 },
    { label: "İtiraz yönetimi", score: 74 },
    { label: "Kapanış", score: 90 },
  ];
  const fill = (s: number) =>
    s >= 80 ? "var(--score-high)" : s >= 50 ? "var(--score-mid)" : "var(--score-low)";
  return (
    <div
      className="rounded-2xl border bg-surface-card p-5 shadow-lg"
      style={{ width: "100%", maxWidth: 400 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
            GİZLİ MÜŞTERİ ARAMASI · #CALL-20481
          </div>
          <div style={{ font: "var(--text-label)", color: "var(--foreground)" }}>
            İtiraz karşılama senaryosu
          </div>
        </div>
        <div className="text-right">
          <div
            style={{
              fontSize: 34,
              lineHeight: 1,
              color: "var(--score-high)",
              fontFamily: "var(--font-mono)",
              fontWeight: 600,
            }}
          >
            <ScoreCounter to={92} />
          </div>
          <div style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>/ 100</div>
        </div>
      </div>
      <WaveformHero bars={40} />
      <div className="mt-4 flex flex-col gap-2.5">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-1">
            <div
              className="flex justify-between"
              style={{ font: "var(--text-caption)", color: "var(--foreground)" }}
            >
              <span>{r.label}</span>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--muted-foreground)" }}>
                {r.score}
              </span>
            </div>
            <div
              style={{
                height: 6,
                borderRadius: 999,
                background: "var(--muted)",
                overflow: "hidden",
              }}
            >
              <div style={{ width: `${r.score}%`, height: "100%", background: fill(r.score) }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
