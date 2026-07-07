import * as React from "react";
import Link from "next/link";

const cols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Ürün",
    links: [
      { label: "Nasıl çalışır", href: "#nasil" },
      { label: "Öne çıkanlar", href: "#metrik" },
      { label: "Giriş", href: "/login" },
    ],
  },
  {
    title: "Şirket",
    links: [
      { label: "Hakkımızda", href: "#" },
      { label: "İletişim", href: "#cta" },
    ],
  },
  {
    title: "Yasal",
    links: [
      { label: "KVKK", href: "#" },
      { label: "Gizlilik", href: "#" },
      { label: "Kullanım şartları", href: "#" },
    ],
  },
  {
    title: "Kaynaklar",
    links: [
      { label: "SSS", href: "#sss" },
      { label: "Blog", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--navy-900)", color: "#c7d3e8" }}>
      <div className="mx-auto px-6 py-14" style={{ maxWidth: 1200 }}>
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="flex items-center justify-center"
                style={{ width: 30, height: 30, borderRadius: 8, background: "var(--primary)" }}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8v8" />
                  <path d="M6.5 4v16" />
                  <path d="M10 7v10" />
                  <path d="M12.5 12.5l3 3 6.5-8" />
                </svg>
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "#fff" }}>
                Mystery<span style={{ color: "var(--blue-500)" }}>Voice</span>
              </span>
            </div>
            <p style={{ font: "var(--text-body)", color: "#a9bad6", maxWidth: 280, lineHeight: 1.55 }}>
              Satış ekiplerini AI gizli müşteri aramalarıyla test edip otomatik puanlayan denetim platformu.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-3">
              <span style={{ font: "var(--text-label)", color: "#fff" }}>{c.title}</span>
              {c.links.map((l) => (
                <Link key={l.label} href={l.href} style={{ font: "var(--text-body)", color: "#a9bad6" }} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div
          className="mt-10 flex flex-col items-center justify-between gap-3 pt-6 sm:flex-row"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span style={{ font: "var(--text-caption)", color: "#7f92b4" }}>
            © {"2026"} Mystery Voice. Tüm hakları saklıdır.
          </span>
          <span style={{ font: "var(--text-caption)", color: "#7f92b4" }}>KVKK & GDPR uyumlu</span>
        </div>
      </div>
    </footer>
  );
}
