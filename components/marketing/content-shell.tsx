import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Content blocks used by blog + legal + about pages. Kept intentionally small.
export type Block =
  | { h: string }
  | { p: string }
  | { list: string[] };

function BrandMark() {
  return (
    <span className="tile">
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8v8" />
        <path d="M6.5 4v16" />
        <path d="M10 7v10" />
        <path d="M12.5 12.5l3 3 6.5-8" />
      </svg>
    </span>
  );
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="content-prose">
      {blocks.map((b, i) => {
        if ("h" in b) return <h2 key={i}>{b.h}</h2>;
        if ("list" in b)
          return (
            <ul key={i}>
              {b.list.map((x, j) => (
                <li key={j}>{x}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b.p}</p>;
      })}
    </div>
  );
}

export function ContentShell({
  eyebrow,
  title,
  subtitle,
  updated,
  wide,
  center,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  updated?: string;
  wide?: boolean;
  center?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="content-nav">
        <div className="wrap content-nav-in">
          <Link className="brand" href="/">
            <BrandMark />
            <span>
              Mystery<span style={{ color: "var(--primary)" }}>Voice</span>
            </span>
          </Link>
          <div className="nav-right">
            <Link className="login" href="/">
              <ArrowLeft size={15} /> Ana sayfa
            </Link>
            <Link className="btn btn-primary btn-sm" href="/login">
              Giriş
            </Link>
          </div>
        </div>
      </header>

      <main className={`wrap content-wrap${wide ? " content-wrap-wide" : ""}`}>
        <div className={`content-hero${center ? " content-hero-center" : ""}`}>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="content-title">{title}</h1>
          {subtitle && <p className="lead">{subtitle}</p>}
          {updated && <span className="content-updated">Son güncelleme: {updated}</span>}
        </div>
        {children}
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-bottom" style={{ borderTop: "none", paddingTop: 0 }}>
            <span>© 2026 Mystery Voice. Tüm hakları saklıdır.</span>
            <div className="content-foot-links">
              <Link href="/blog">Blog</Link>
              <Link href="/hakkimizda">Hakkımızda</Link>
              <Link href="/iletisim">İletişim</Link>
              <Link href="/kvkk">KVKK</Link>
              <Link href="/gizlilik">Gizlilik</Link>
              <Link href="/kullanim-sartlari">Kullanım Şartları</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
