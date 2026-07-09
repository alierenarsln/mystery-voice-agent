"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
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

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.6 2.4-7.2 2.4-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.6 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C39.9 36.5 44 31 44 24c0-1.3-.1-2.3-.4-3.5z" />
    </svg>
  );
}

export default function LoginPage() {
  const { lang, setLang } = useLang();
  const router = useRouter();
  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [busy, setBusy] = React.useState<null | "pw" | "google" | "magic">(null);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");

  const redirectTo = () =>
    `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/auth/callback`;

  async function withGoogle() {
    setBusy("google");
    setError("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: redirectTo() },
      });
      if (error) {
        setError(error.message);
        setBusy(null);
      }
      // on success the browser is redirected to Google
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setBusy(null);
    }
  }

  async function submitPassword(e: React.FormEvent) {
    e.preventDefault();
    setBusy("pw");
    setError("");
    setNotice("");
    try {
      const supabase = createSupabaseBrowserClient();
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirectTo() },
        });
        if (error) setError(error.message);
        else if (data.session) {
          router.push("/app");
          router.refresh();
        } else setNotice(t(lang, "auth.confirmEmail"));
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setError(error.message);
        else {
          router.push("/app");
          router.refresh();
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  async function sendReset() {
    if (!email) {
      setError(t(lang, "auth.email"));
      return;
    }
    setBusy("magic");
    setError("");
    setNotice("");
    try {
      const supabase = createSupabaseBrowserClient();
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${siteUrl}/reset-password`,
      });
      if (error) setError(error.message);
      else setNotice(t(lang, "auth.resetSent"));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  async function sendMagicLink() {
    if (!email) {
      setError(t(lang, "auth.email"));
      return;
    }
    setBusy("magic");
    setError("");
    setNotice("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: redirectTo() },
      });
      if (error) setError(error.message);
      else setNotice(t(lang, "auth.sent"));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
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
              {t(lang, mode === "signup" ? "auth.signup" : "auth.signin")}
            </span>
            <span style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
              {t(lang, "auth.subtitle")}
            </span>
          </div>

          {/* Google */}
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={withGoogle}
            disabled={busy !== null}
          >
            {busy === "google" ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            {t(lang, "auth.google")}
          </Button>

          {/* divider */}
          <div className="my-4 flex items-center gap-3">
            <span className="h-px flex-1" style={{ background: "var(--border)" }} />
            <span style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
              {t(lang, "auth.or")}
            </span>
            <span className="h-px flex-1" style={{ background: "var(--border)" }} />
          </div>

          {/* email + password */}
          <form onSubmit={submitPassword} className="flex flex-col gap-4">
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
            <div className="grid gap-2">
              <Label htmlFor="password">{t(lang, "auth.password")}</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy !== null}>
              {busy === "pw" && <Loader2 size={16} className="animate-spin" />}
              {t(lang, mode === "signup" ? "auth.signup" : "auth.signin")}
            </Button>
          </form>

          {mode === "signin" && (
            <div className="mt-2 text-center">
              <button
                type="button"
                onClick={sendReset}
                disabled={busy !== null}
                className="text-xs underline"
                style={{ color: "var(--muted-foreground)" }}
              >
                {t(lang, "auth.forgot")}
              </button>
            </div>
          )}

          {notice && (
            <div
              className="mt-4 flex items-center gap-2 rounded-md p-3 text-center"
              style={{ background: "color-mix(in srgb, var(--success) 12%, transparent)" }}
            >
              <CheckCircle2 size={18} color="var(--success)" />
              <span style={{ font: "var(--text-body)", color: "var(--foreground)" }}>
                {notice}
              </span>
            </div>
          )}
          {error && (
            <p className="mt-3 text-center text-sm" style={{ color: "var(--destructive)" }}>
              {error}
            </p>
          )}

          {/* mode toggle */}
          <div className="mt-5 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
            {t(lang, mode === "signup" ? "auth.haveAccount" : "auth.noAccount")}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signup" ? "signin" : "signup");
                setError("");
                setNotice("");
              }}
              style={{ color: "var(--primary)", fontWeight: 600 }}
            >
              {t(lang, mode === "signup" ? "auth.signin" : "auth.signup")}
            </button>
          </div>

          {/* magic link fallback */}
          <div className="mt-2 text-center">
            <button
              type="button"
              onClick={sendMagicLink}
              disabled={busy !== null}
              className="text-xs underline"
              style={{ color: "var(--muted-foreground)" }}
            >
              {busy === "magic" ? t(lang, "auth.checking") : t(lang, "auth.magicLink")}
            </button>
          </div>

          {/* language */}
          <div className="mt-6 flex justify-center gap-2 text-xs">
            <button
              onClick={() => setLang("tr")}
              style={{
                color: lang === "tr" ? "var(--primary)" : "var(--muted-foreground)",
                fontWeight: lang === "tr" ? 700 : 400,
              }}
            >
              TR
            </button>
            <span style={{ color: "var(--muted-foreground)" }}>·</span>
            <button
              onClick={() => setLang("en")}
              style={{
                color: lang === "en" ? "var(--primary)" : "var(--muted-foreground)",
                fontWeight: lang === "en" ? 700 : 400,
              }}
            >
              EN
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
