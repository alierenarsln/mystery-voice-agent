"use client";

import * as React from "react";

const BRANDS = ["SCKTR", "GlobalCTN", "GetCTN", "ITR Dubai", "Verimore"];

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...BRANDS, ...BRANDS];
  return (
    <div style={{ overflow: "hidden", width: "100%" }}>
      <div
        className="mv-marquee flex items-center"
        style={{
          gap: 56,
          width: "max-content",
          animation: `mv-marquee ${reverse ? 34 : 28}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {items.map((b, i) => (
          <span
            key={`${b}-${i}`}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 20,
              letterSpacing: "-0.01em",
              color: "var(--gray-400)",
              whiteSpace: "nowrap",
            }}
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee() {
  return (
    <div className="flex flex-col gap-6">
      <p
        className="text-center"
        style={{ font: "var(--text-label)", color: "var(--muted-foreground)", letterSpacing: "var(--ls-wide)" }}
      >
        Bu markaların satış ekiplerinde kullanılıyor
      </p>
      <div className="flex flex-col gap-4">
        <Row />
        <Row reverse />
      </div>
    </div>
  );
}
