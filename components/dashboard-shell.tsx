"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang, useTheme } from "@/components/providers";
import { t, type DictKey } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Boxes,
  Users,
  ListChecks,
  CalendarClock,
  PhoneIncoming,
  Sparkles,
  MessagesSquare,
  CalendarCheck,
  Sun,
  Moon,
  LogOut,
  ExternalLink,
} from "lucide-react";

const nav = [
  { href: "/app", key: "nav.overview" as DictKey, icon: LayoutDashboard },
  { href: "/app/agents", key: "nav.agents" as DictKey, icon: Boxes },
  { href: "/app/conversations", key: "nav.conversations" as DictKey, icon: MessagesSquare },
  { href: "/app/bookings", key: "nav.bookings" as DictKey, icon: CalendarCheck },
  { href: "/app/callbacks", key: "nav.callbacks" as DictKey, icon: PhoneIncoming },
  { href: "/app/demos", key: "nav.demos" as DictKey, icon: Sparkles },
  { href: "/app/targets", key: "nav.targets" as DictKey, icon: Users },
  { href: "/app/scenarios", key: "nav.scenarios" as DictKey, icon: ListChecks },
  { href: "/app/schedule", key: "nav.schedule" as DictKey, icon: CalendarClock },
];

function LogoMark() {
  return (
    <span
      className="flex flex-none items-center justify-center"
      style={{ width: 30, height: 30, borderRadius: 8, background: "var(--primary)" }}
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="Mystery Voice"
      >
        <path d="M3 8v8" />
        <path d="M6.5 4v16" />
        <path d="M10 7v10" />
        <path d="M12.5 12.5l3 3 6.5-8" />
      </svg>
    </span>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/app" ? pathname === "/app" : pathname.startsWith(href);
}

export function DashboardShell({
  email,
  children,
}: {
  email: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  const activeItem = nav.find((n) => isActive(pathname, n.href)) ?? nav[0];
  const title = pathname.startsWith("/app/calls")
    ? "Arama Detayı"
    : t(lang, activeItem.key);
  const initials = (email ?? "MV").slice(0, 2).toUpperCase();

  async function signOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen" style={{ background: "var(--surface-page)" }}>
      {/* Sidebar */}
      <aside
        className="hidden shrink-0 flex-col md:flex"
        style={{
          width: "var(--sidebar-width)",
          background: "var(--surface-sidebar)",
          padding: "18px 14px",
          gap: 6,
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          style={{ padding: "4px 8px 18px" }}
          title={t(lang, "nav.backToSite")}
        >
          <LogoMark />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 17,
              color: "#fff",
              letterSpacing: "-0.01em",
            }}
          >
            Mystery<span style={{ color: "var(--blue-500)" }}>Voice</span>
          </span>
        </Link>

        {nav.map((n) => {
          const on = isActive(pathname, n.href);
          const Icon = n.icon;
          return (
            <Link
              key={n.href}
              href={n.href}
              className="flex items-center gap-3 rounded-md transition-colors"
              style={{
                padding: "10px 12px",
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: on ? 600 : 500,
                background: on ? "var(--sidebar-active)" : "transparent",
                color: on ? "#fff" : "var(--sidebar-foreground)",
              }}
            >
              <Icon size={18} />
              {t(lang, n.key)}
            </Link>
          );
        })}

        <div className="mt-auto flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md transition-colors"
            style={{
              padding: "8px 12px",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              fontWeight: 500,
              color: "var(--sidebar-foreground)",
            }}
          >
            <ExternalLink size={15} />
            {t(lang, "nav.backToSite")}
          </Link>
          <Link
            href="/app/account"
            style={{
              display: "block",
              padding: 12,
              borderRadius: "var(--radius-lg)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <div style={{ fontSize: 12, color: "var(--sidebar-foreground)", marginBottom: 4 }}>
              {t(lang, "nav.account")}
            </div>
            <div
              className="truncate"
              style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}
              title={email ?? ""}
            >
              {email ?? "—"}
            </div>
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <header
          className="flex flex-none items-center justify-between"
          style={{
            height: "var(--topbar-height)",
            padding: "0 24px",
            background: "var(--surface-card)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="md:hidden">
              <LogoMark />
            </span>
            <h1 style={{ font: "var(--text-h2)", color: "var(--foreground)", margin: 0 }}>
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="flex gap-1"
              style={{ background: "var(--muted)", padding: 3, borderRadius: "var(--radius-md)" }}
            >
              {(["tr", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    cursor: "pointer",
                    fontFamily: "var(--font-sans)",
                    fontSize: 12,
                    fontWeight: 600,
                    background: lang === l ? "var(--surface-card)" : "transparent",
                    color: lang === l ? "var(--foreground)" : "var(--muted-foreground)",
                    boxShadow: lang === l ? "var(--shadow-xs)" : "none",
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              onClick={toggleTheme}
              aria-label="Tema"
              className="flex items-center justify-center"
              style={{
                width: 36,
                height: 36,
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "var(--surface-card)",
                color: "var(--foreground)",
                cursor: "pointer",
              }}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={signOut}
              aria-label={t(lang, "nav.signout")}
              title={t(lang, "nav.signout")}
              className="flex items-center justify-center"
              style={{
                width: 36,
                height: 36,
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "var(--surface-card)",
                color: "var(--foreground)",
                cursor: "pointer",
              }}
            >
              <LogOut size={16} />
            </button>
            <Link
              href="/app/account"
              title={t(lang, "nav.account")}
              className="flex items-center justify-center"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: "var(--navy-700)",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {initials}
            </Link>
          </div>
        </header>

        {/* Mobile nav */}
        <nav
          className="flex gap-1 md:hidden"
          style={{ background: "var(--surface-card)", borderBottom: "1px solid var(--border)", padding: 8 }}
        >
          {nav.map((n) => {
            const on = isActive(pathname, n.href);
            const Icon = n.icon;
            return (
              <Link
                key={n.href}
                href={n.href}
                className="flex flex-1 flex-col items-center gap-1 rounded-md py-2 text-xs"
                style={{ color: on ? "var(--primary)" : "var(--muted-foreground)" }}
              >
                <Icon size={18} />
                {t(lang, n.key)}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-6" style={{ maxWidth: "var(--content-max)", width: "100%" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
