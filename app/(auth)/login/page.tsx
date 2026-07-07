"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Panel } from "@/components/ui/panel";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { Loader2, CheckCircle2 } from "lucide-react";

function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <span
      className="flex items-center justify-center"
      style={{ width: size, height: size, borderRadius: 10, background: "var(--primary)" }}
    >
      <svg
        width={size * 0.6}
        height={size * 0.6}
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

export default function LoginPage() {
  const { lang, setLang } = useLang();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createSupabaseBrowserClient();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${siteUrl}/auth/callback` },
    });
    if (error) {
      setStatus("error");
      setMessage(error.message);
    } else {
      setStatus("sent");
    }
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center p-4"
      style={{ background: "var(--surface-page)" }}
    >
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <LogoMark />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 22,
              color: "var(--foreground)",
              letterSpacing: "-0.01em",
            }}
          >
            Mystery<span style={{ color: "var(--primary)" }}>Voice</span>
          </span>
        </div>

        <Panel>
          <div className="flex flex-col gap-1 pb-4 text-center">
            <span style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>
              {t(lang, "auth.title")}
            </span>
            <span style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
              {t(lang, "auth.subtitle")}
            </span>
          </div>

          {status === "sent" ? (
            <div
              className="flex flex-col items-center gap-2 rounded-md p-5 text-center"
              style={{ background: "color-mix(in srgb, var(--success) 12%, transparent)" }}
            >
              <CheckCircle2 size={28} color="var(--success)" />
              <span style={{ font: "var(--text-body)", color: "var(--foreground)" }}>
                {t(lang, "auth.sent")}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">{t(lang, "auth.email")}</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={status === "sending"}>
                {status === "sending" && <Loader2 size={16} className="animate-spin" />}
                {status === "sending" ? t(lang, "auth.checking") : t(lang, "auth.send")}
              </Button>
              {status === "error" && (
                <p className="text-center text-sm" style={{ color: "var(--destructive)" }}>
                  {message}
                </p>
              )}
            </form>
          )}

          <div className="mt-6 flex justify-center gap-2 text-xs">
            <button
              onClick={() => setLang("tr")}
              style={{ color: lang === "tr" ? "var(--primary)" : "var(--muted-foreground)", fontWeight: lang === "tr" ? 700 : 400 }}
            >
              TR
            </button>
            <span style={{ color: "var(--muted-foreground)" }}>·</span>
            <button
              onClick={() => setLang("en")}
              style={{ color: lang === "en" ? "var(--primary)" : "var(--muted-foreground)", fontWeight: lang === "en" ? 700 : 400 }}
            >
              EN
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
