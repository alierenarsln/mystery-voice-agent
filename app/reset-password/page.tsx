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

export default function ResetPasswordPage() {
  const { lang } = useLang();
  const router = useRouter();
  const [password, setPassword] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [ready, setReady] = React.useState(false);
  const [error, setError] = React.useState("");
  const [done, setDone] = React.useState(false);

  // The recovery link lands here; the browser client establishes a recovery
  // session from the URL. Exchange the code if it's a PKCE link, then allow the
  // user to set a new password.
  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    (async () => {
      try {
        const url = new URL(window.location.href);
        const code = url.searchParams.get("code");
        if (code) {
          await supabase.auth.exchangeCodeForSession(code);
        }
        const { data } = await supabase.auth.getSession();
        setReady(!!data.session);
        if (!data.session) setError("Bağlantı geçersiz veya süresi dolmuş. Lütfen tekrar sıfırlama isteyin.");
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    })();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true);
      setTimeout(() => {
        router.push("/app");
        router.refresh();
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4" style={{ background: "var(--surface-page)" }}>
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--foreground)" }}>
            Mystery<span style={{ color: "var(--primary)" }}>Voice</span>
          </span>
        </div>
        <Panel>
          <div className="flex flex-col gap-1 pb-4 text-center">
            <span style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>
              {t(lang, "auth.newPassword")}
            </span>
          </div>

          {done ? (
            <div className="flex items-center gap-2 rounded-md p-3" style={{ background: "color-mix(in srgb, var(--success) 12%, transparent)" }}>
              <CheckCircle2 size={18} color="var(--success)" />
              <span style={{ font: "var(--text-body)", color: "var(--foreground)" }}>{t(lang, "auth.passwordUpdated")}</span>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="pw">{t(lang, "auth.newPassword")}</Label>
                <Input
                  id="pw"
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={!ready}
                />
              </div>
              <Button type="submit" className="w-full" disabled={busy || !ready}>
                {busy && <Loader2 size={16} className="animate-spin" />}
                {t(lang, "auth.updatePassword")}
              </Button>
            </form>
          )}

          {error && (
            <p className="mt-3 text-center text-sm" style={{ color: "var(--destructive)" }}>{error}</p>
          )}
        </Panel>
      </div>
    </div>
  );
}
