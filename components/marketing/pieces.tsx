import * as React from "react";
import Link from "next/link";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: "var(--ls-caps)",
        textTransform: "uppercase",
        color: "var(--primary)",
      }}
    >
      {children}
    </span>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-3 py-1"
      style={{
        font: "var(--text-caption)",
        color: "var(--foreground)",
        background: "var(--surface-card)",
      }}
    >
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  center?: boolean;
}) {
  return (
    <div
      className="flex flex-col gap-3"
      style={{ maxWidth: 720, textAlign: center ? "center" : "left", marginInline: center ? "auto" : undefined }}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 style={{ font: "var(--text-h1)", color: "var(--foreground)", letterSpacing: "var(--ls-tight)", margin: 0 }}>
        {title}
      </h2>
      {description && (
        <p style={{ font: "var(--text-xl)", color: "var(--muted-foreground)", lineHeight: 1.55, margin: 0 }}>
          {description}
        </p>
      )}
    </div>
  );
}

export function StepCard({
  n,
  title,
  body,
  icon,
  delay = 0,
}: {
  n: string;
  title: string;
  body: string;
  icon: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="flex flex-col gap-3 rounded-xl border bg-surface-card p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span
          className="flex items-center justify-center rounded-md"
          style={{ width: 34, height: 34, background: "var(--accent)", color: "var(--accent-foreground)" }}
        >
          {icon}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted-foreground)" }}>{n}</span>
      </div>
      <h3 style={{ font: "var(--text-h3)", color: "var(--foreground)", margin: 0 }}>{title}</h3>
      <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)", lineHeight: 1.55, margin: 0 }}>{body}</p>
    </Reveal>
  );
}

export function FeatureBlock({
  eyebrow,
  title,
  body,
  pills,
  visual,
  flip = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  pills: string[];
  visual: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <Reveal style={{ order: flip ? 2 : 1 }} className="flex flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 style={{ font: "var(--text-h2)", color: "var(--foreground)", margin: 0, letterSpacing: "var(--ls-tight)" }}>
          {title}
        </h3>
        <p style={{ font: "var(--text-lg)", color: "var(--muted-foreground)", lineHeight: 1.6, margin: 0 }}>{body}</p>
        <div className="flex flex-wrap gap-2">
          {pills.map((p) => (
            <Pill key={p}>{p}</Pill>
          ))}
        </div>
      </Reveal>
      <Reveal delay={80} style={{ order: flip ? 1 : 2 }}>
        {visual}
      </Reveal>
    </div>
  );
}

export function MetricCard({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  return (
    <Reveal delay={delay} className="flex flex-col gap-1 rounded-xl border bg-surface-card p-6 text-center shadow-sm">
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontWeight: 600,
          fontSize: 30,
          color: "var(--foreground)",
          lineHeight: 1,
        }}
      >
        {value}
      </span>
      <span style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>{label}</span>
    </Reveal>
  );
}

export function CtaBand({
  title,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <div
      className="flex flex-col items-center gap-6 rounded-2xl px-6 py-14 text-center"
      style={{ background: "var(--navy-900)" }}
    >
      <h2
        style={{
          font: "var(--text-h1)",
          color: "#fff",
          letterSpacing: "var(--ls-tight)",
          margin: 0,
          maxWidth: 640,
        }}
      >
        {title}
      </h2>
      <Button asChild size="lg">
        <Link href={ctaHref}>{ctaLabel}</Link>
      </Button>
    </div>
  );
}
