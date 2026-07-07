"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang, useTheme } from "@/components/providers";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Phone,
  Target,
  ClipboardList,
  Sun,
  Moon,
  LogOut,
  Mic,
} from "lucide-react";

const nav = [
  { href: "/", key: "nav.overview" as const, icon: LayoutDashboard },
  { href: "/targets", key: "nav.targets" as const, icon: Target },
  { href: "/scenarios", key: "nav.scenarios" as const, icon: ClipboardList },
];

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

  async function signOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-card md:flex">
        <div className="flex h-16 items-center gap-2 border-b px-6 text-primary">
          <Mic className="h-6 w-6 text-accent" />
          <span className="font-bold">Mystery Voice</span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {t(lang, item.key)}
              </Link>
            );
          })}
        </nav>
        <div className="border-t p-3 text-xs text-muted-foreground">
          <div className="truncate px-3 pb-2">{email}</div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-card px-6">
          {/* Mobile brand */}
          <div className="flex items-center gap-2 text-primary md:hidden">
            <Mic className="h-5 w-5 text-accent" />
            <span className="font-bold">Mystery Voice</span>
          </div>
          <div className="hidden md:block" />

          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-md border text-xs">
              <button
                onClick={() => setLang("tr")}
                className={cn(
                  "px-2 py-1",
                  lang === "tr"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground"
                )}
              >
                TR
              </button>
              <button
                onClick={() => setLang("en")}
                className={cn(
                  "px-2 py-1",
                  lang === "en"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground"
                )}
              >
                EN
              </button>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button variant="ghost" size="icon" onClick={signOut} title={t(lang, "nav.signout")}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Mobile nav */}
        <nav className="flex gap-1 border-b bg-card p-2 md:hidden">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-md py-2 text-xs",
                  active ? "text-accent" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {t(lang, item.key)}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
