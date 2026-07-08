"use client";

import * as React from "react";

// Standalone, iframe-embeddable Geri-Arama form. Self-contained styling (no
// dependency on host-site CSS). Reads ?org=<uuid> from the URL and POSTs to the
// same-origin /api/callback. Designed to be dropped into any website.

export default function CallbackEmbedPage() {
  const [org, setOrg] = React.useState("");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [note, setNote] = React.useState("");
  const [company, setCompany] = React.useState(""); // honeypot
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setOrg(q.get("org") ?? "");
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          org,
          name,
          phone,
          note,
          company,
          source: document.referrer || "embed",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "hata");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setBusy(false);
    }
  }

  const S = {
    wrap: {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      maxWidth: 380,
      margin: "0 auto",
      padding: 20,
      color: "#0b1e3f",
    } as React.CSSProperties,
    label: { display: "block", fontSize: 13, fontWeight: 600, margin: "12px 0 5px" } as React.CSSProperties,
    input: {
      width: "100%",
      boxSizing: "border-box" as const,
      padding: "11px 12px",
      fontSize: 15,
      border: "1px solid #d5dae3",
      borderRadius: 9,
      outline: "none",
    } as React.CSSProperties,
    btn: {
      width: "100%",
      marginTop: 16,
      padding: "12px 16px",
      fontSize: 15,
      fontWeight: 700,
      color: "#fff",
      background: "#2563eb",
      border: "none",
      borderRadius: 9,
      cursor: "pointer",
    } as React.CSSProperties,
  };

  if (done) {
    return (
      <div style={{ ...S.wrap, textAlign: "center", paddingTop: 48 }}>
        <div style={{ fontSize: 40 }}>✅</div>
        <h3 style={{ margin: "10px 0 6px", fontSize: 19 }}>Talebiniz alındı</h3>
        <p style={{ fontSize: 14, color: "#5b6577", lineHeight: 1.5 }}>
          En kısa sürede sizi arayacağız. Teşekkürler!
        </p>
      </div>
    );
  }

  return (
    <div style={S.wrap}>
      <h3 style={{ margin: "0 0 2px", fontSize: 19, fontWeight: 700 }}>Sizi arayalım</h3>
      <p style={{ fontSize: 13, color: "#5b6577", margin: 0 }}>
        Numaranızı bırakın, saniyeler içinde dönelim.
      </p>
      <form onSubmit={submit}>
        <label style={S.label}>Ad Soyad</label>
        <input style={S.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Adınız" />
        <label style={S.label}>Telefon *</label>
        <input
          style={S.input}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          type="tel"
          placeholder="+90 5xx xxx xx xx"
        />
        <label style={S.label}>Not (opsiyonel)</label>
        <input style={S.input} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Konu" />
        {/* honeypot — hidden from users */}
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          name="company"
          tabIndex={-1}
          autoComplete="off"
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
          aria-hidden="true"
        />
        <button style={{ ...S.btn, opacity: busy || !org ? 0.6 : 1 }} disabled={busy || !org}>
          {busy ? "Gönderiliyor…" : "Beni Ara"}
        </button>
        {!org && (
          <p style={{ fontSize: 12, color: "#b91c1c", marginTop: 8 }}>
            Widget yapılandırması eksik (org).
          </p>
        )}
        {error && <p style={{ fontSize: 13, color: "#b91c1c", marginTop: 8 }}>{error}</p>}
      </form>
    </div>
  );
}
