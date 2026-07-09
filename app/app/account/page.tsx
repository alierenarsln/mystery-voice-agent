"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { useLang } from "@/components/providers";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { SkeletonCard } from "@/components/ui/skeleton";
import { CheckCircle2, Copy, Check, LogOut, User } from "lucide-react";

export default function AccountPage() {
  const { lang } = useLang();
  const router = useRouter();
  const supabase = React.useMemo(() => createSupabaseBrowserClient(), []);

  const [loading, setLoading] = React.useState(true);
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [avatar, setAvatar] = React.useState<string | null>(null);
  const [createdAt, setCreatedAt] = React.useState<string | null>(null);
  const [orgId, setOrgId] = React.useState("");
  const [provider, setProvider] = React.useState("");

  const [savingName, setSavingName] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [savingPw, setSavingPw] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const [error, setError] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      const u = data.user;
      if (u) {
        setEmail(u.email ?? "");
        setName((u.user_metadata?.full_name as string) || (u.user_metadata?.name as string) || "");
        setAvatar((u.user_metadata?.avatar_url as string) || (u.user_metadata?.picture as string) || null);
        setCreatedAt(u.created_at ?? null);
        setProvider((u.app_metadata?.provider as string) || "email");
      }
      const org = await supabase.from("agents").select("org_id").limit(1).maybeSingle();
      setOrgId((org.data?.org_id as string) ?? "");
      setLoading(false);
    })();
  }, [supabase]);

  async function saveName() {
    setSavingName(true);
    setNotice("");
    setError("");
    try {
      const { error } = await supabase.auth.updateUser({ data: { full_name: name } });
      if (error) throw error;
      setNotice(lang === "tr" ? "İsim güncellendi." : "Name updated.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSavingName(false);
    }
  }

  async function savePassword() {
    if (password.length < 6) return;
    setSavingPw(true);
    setNotice("");
    setError("");
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setPassword("");
      setNotice(lang === "tr" ? "Şifre güncellendi." : "Password updated.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSavingPw(false);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const initials = (name || email || "MV").slice(0, 2).toUpperCase();
  const title = lang === "tr" ? "Hesabım" : "My Account";

  if (loading) return <SkeletonCard lines={8} />;

  return (
    <div className="flex max-w-2xl flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 style={{ font: "var(--text-h2)", color: "var(--foreground)" }}>{title}</h2>
        <p style={{ font: "var(--text-body)", color: "var(--muted-foreground)" }}>
          {lang === "tr" ? "Profil bilgilerini görüntüle ve düzenle." : "View and edit your profile."}
        </p>
      </div>

      {(notice || error) && (
        <div
          className="flex items-center gap-2 rounded-md p-3"
          style={{
            background: error
              ? "color-mix(in srgb, var(--destructive) 12%, transparent)"
              : "color-mix(in srgb, var(--success) 12%, transparent)",
          }}
        >
          <CheckCircle2 size={16} color={error ? "var(--destructive)" : "var(--success)"} />
          <span style={{ font: "var(--text-body)", color: "var(--foreground)" }}>{error || notice}</span>
        </div>
      )}

      {/* Profile */}
      <Panel>
        <div className="flex items-center gap-4">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt="" width={56} height={56} style={{ borderRadius: "50%" }} />
          ) : (
            <span
              className="flex items-center justify-center"
              style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--navy-700)", color: "#fff", fontSize: 20, fontWeight: 600 }}
            >
              {initials}
            </span>
          )}
          <div className="min-w-0">
            <div style={{ font: "var(--text-h3)", color: "var(--foreground)" }}>{name || "—"}</div>
            <div className="truncate" style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted-foreground)" }}>
              {email}
            </div>
            <div className="mt-1 flex gap-2">
              <Badge tone="outline">{provider === "google" ? "Google" : lang === "tr" ? "E-posta" : "Email"}</Badge>
              {createdAt && (
                <Badge tone="neutral">
                  {lang === "tr" ? "Üyelik" : "Joined"}: {formatDate(createdAt, lang === "tr" ? "tr-TR" : "en-US")}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Panel>

      {/* Editable name */}
      <Panel title={lang === "tr" ? "Görünen ad" : "Display name"}>
        <div className="flex items-end gap-2">
          <div className="grid flex-1 gap-2">
            <Label>{lang === "tr" ? "Ad Soyad" : "Full name"}</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={lang === "tr" ? "Adınız" : "Your name"} />
          </div>
          <Button onClick={saveName} disabled={savingName}>
            {savingName ? t(lang, "common.loading") : t(lang, "common.save")}
          </Button>
        </div>
      </Panel>

      {/* Password */}
      <Panel
        title={lang === "tr" ? "Şifre" : "Password"}
        description={lang === "tr" ? "Yeni bir şifre belirle (Google ile giriş yaptıysan da şifre ekleyebilirsin)." : "Set a new password."}
      >
        <div className="flex items-end gap-2">
          <div className="grid flex-1 gap-2">
            <Label>{lang === "tr" ? "Yeni şifre" : "New password"}</Label>
            <Input type="password" value={password} minLength={6} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <Button onClick={savePassword} disabled={savingPw || password.length < 6}>
            {savingPw ? t(lang, "common.loading") : lang === "tr" ? "Güncelle" : "Update"}
          </Button>
        </div>
      </Panel>

      {/* Org / workspace */}
      <Panel title={lang === "tr" ? "Çalışma alanı" : "Workspace"} description={lang === "tr" ? "Widget ve API'lerde kullanılan hesap kimliğin." : "Your account id used in widgets & APIs."}>
        <div className="flex items-center gap-2">
          <code
            className="flex-1 overflow-x-auto rounded-md p-2.5"
            style={{ background: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--foreground)" }}
          >
            {orgId || "—"}
          </code>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard?.writeText(orgId);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          >
            {copied ? <Check size={15} color="var(--success)" /> : <Copy size={15} />}
          </Button>
        </div>
      </Panel>

      <div>
        <Button variant="outline" onClick={signOut}>
          <LogOut size={16} /> {t(lang, "nav.signout")}
        </Button>
      </div>
    </div>
  );
}
