"use client";

import * as React from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { Mic, Loader2 } from "lucide-react";

export default function LoginPage() {
  const { lang, setLang } = useLang();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [message, setMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createSupabaseBrowserClient();
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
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
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary to-accent p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2 text-white">
          <Mic className="h-8 w-8" />
          <span className="text-xl font-bold">Mystery Voice</span>
        </div>
        <Card>
          <CardHeader className="space-y-2 text-center">
            <CardTitle className="text-2xl">{t(lang, "auth.title")}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {t(lang, "auth.subtitle")}
            </p>
          </CardHeader>
          <CardContent>
            {status === "sent" ? (
              <p className="rounded-md bg-emerald-500/10 p-4 text-center text-sm text-emerald-600 dark:text-emerald-400">
                {t(lang, "auth.sent")}
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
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
                <Button
                  type="submit"
                  className="w-full"
                  disabled={status === "sending"}
                >
                  {status === "sending" && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  {status === "sending"
                    ? t(lang, "auth.checking")
                    : t(lang, "auth.send")}
                </Button>
                {status === "error" && (
                  <p className="text-center text-sm text-destructive">
                    {message}
                  </p>
                )}
              </form>
            )}

            <div className="mt-6 flex justify-center gap-2 text-xs">
              <button
                onClick={() => setLang("tr")}
                className={lang === "tr" ? "font-bold text-accent" : "text-muted-foreground"}
              >
                TR
              </button>
              <span className="text-muted-foreground">·</span>
              <button
                onClick={() => setLang("en")}
                className={lang === "en" ? "font-bold text-accent" : "text-muted-foreground"}
              >
                EN
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
