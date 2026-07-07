"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function LogoMark() {
  return (
    <span
      className="flex flex-none items-center justify-center"
      style={{ width: 30, height: 30, borderRadius: 8, background: "var(--primary)" }}
    >
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-label="Mystery Voice">
        <path d="M3 8v8" />
        <path d="M6.5 4v16" />
        <path d="M10 7v10" />
        <path d="M12.5 12.5l3 3 6.5-8" />
      </svg>
    </span>
  );
}

const links = [
  { href: "#urun", label: "Ürün" },
  { href: "#nasil", label: "Nasıl çalışır" },
  { href: "#metrik", label: "Öne çıkanlar" },
  { href: "#sss", label: "SSS" },
];

export function MarketingNav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: scrolled ? "color-mix(in srgb, var(--surface-card) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "saturate(180%) blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "background var(--dur-base), border-color var(--dur-base)",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between px-6"
        style={{ maxWidth: 1200, height: 68 }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--foreground)", letterSpacing: "-0.01em" }}>
            Mystery<span style={{ color: "var(--primary)" }}>Voice</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}
              className="transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Giriş</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="#cta">Demo İste</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
