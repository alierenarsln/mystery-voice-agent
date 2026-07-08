import * as React from "react";

// Per-post inline SVG illustrations. No external assets (CSP-safe), theme-aware
// via design tokens. Each fills its container (thumb / banner) edge to edge.
export type PostArtKind = "scenario" | "scoring" | "scale";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 132"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {children}
    </svg>
  );
}

// 1) Senaryo kurgusu — çağrı kartı + persona + konuşma balonu + ses dalgası
function Scenario() {
  return (
    <Frame>
      <rect
        x="46"
        y="26"
        width="228"
        height="80"
        rx="12"
        fill="var(--surface-card)"
        stroke="var(--border)"
      />
      <circle cx="72" cy="52" r="11" fill="var(--primary)" opacity="0.9" />
      <rect x="92" y="45" width="70" height="7" rx="3.5" fill="var(--muted-foreground)" opacity="0.5" />
      <rect x="92" y="58" width="46" height="6" rx="3" fill="var(--muted-foreground)" opacity="0.3" />
      <rect x="180" y="40" width="70" height="30" rx="10" fill="var(--accent)" />
      <path d="M196 70 l0 8 l8 -8 z" fill="var(--accent)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={66 + i * 24}
          y={88 - (i % 3) * 5}
          width="7"
          height={10 + (i % 3) * 10}
          rx="3.5"
          fill="var(--primary)"
          opacity={0.35 + (i % 3) * 0.2}
        />
      ))}
    </Frame>
  );
}

// 2) Puanlama — skor halkası + kriter barları
function Scoring() {
  return (
    <Frame>
      <circle cx="86" cy="66" r="30" fill="none" stroke="var(--border)" strokeWidth="8" />
      <circle
        cx="86"
        cy="66"
        r="30"
        fill="none"
        stroke="var(--score-high)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="188"
        strokeDashoffset="48"
        transform="rotate(-90 86 66)"
      />
      <text
        x="86"
        y="72"
        textAnchor="middle"
        fill="var(--foreground)"
        fontFamily="var(--font-mono, monospace)"
        fontSize="20"
        fontWeight="700"
      >
        82
      </text>
      {[
        [96, "var(--score-high)"],
        [70, "var(--score-mid)"],
        [44, "var(--score-low)"],
        [80, "var(--score-high)"],
      ].map(([w, c], i) => (
        <g key={i}>
          <rect x="150" y={38 + i * 16} width="128" height="7" rx="3.5" fill="var(--muted)" />
          <rect x="150" y={38 + i * 16} width={(Number(w) / 100) * 128} height="7" rx="3.5" fill={c as string} />
        </g>
      ))}
    </Frame>
  );
}

// 3) Çok markalı ölçekleme — merkez hub + bağlı marka düğümleri
function Scale() {
  const nodes = [
    [80, 40],
    [80, 92],
    [240, 40],
    [240, 92],
  ];
  return (
    <Frame>
      {nodes.map(([x, y], i) => (
        <line key={i} x1="160" y1="66" x2={x} y2={y} stroke="var(--border)" strokeWidth="2" />
      ))}
      {nodes.map(([x, y], i) => (
        <rect
          key={i}
          x={x - 30}
          y={y - 14}
          width="60"
          height="28"
          rx="8"
          fill="var(--surface-card)"
          stroke="var(--border)"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x - 18} cy={y} r="5" fill="var(--primary)" opacity={0.55 + i * 0.12} />
      ))}
      <circle cx="160" cy="66" r="22" fill="var(--primary)" />
      <path
        d="M152 66 l6 6 l12 -14"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

export function PostArt({ kind }: { kind: PostArtKind }) {
  if (kind === "scoring") return <Scoring />;
  if (kind === "scale") return <Scale />;
  return <Scenario />;
}
