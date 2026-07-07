import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/marketing/reveal";
import { HeroAuditCard } from "@/components/marketing/hero-visual";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { Accordion } from "@/components/marketing/accordion";
import {
  Eyebrow,
  Pill,
  SectionTitle,
  StepCard,
  FeatureBlock,
  MetricCard,
  CtaBand,
} from "@/components/marketing/pieces";
import {
  PhoneCall,
  ClipboardCheck,
  LineChart,
  ShieldCheck,
  Lock,
  Repeat,
  Languages,
  Flag,
  CalendarClock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Mystery Voice — Satış ekibinizi AI gizli müşteri aramalarıyla test edin",
  description:
    "Otomatik AI gizli müşteri telefon aramaları satış ekibinizi test eder, çağrıları rubriğe göre puanlar; transkript, ses kaydı ve koçluk raporu sunar.",
};

const MAX = 1200;
const section = (extra?: React.CSSProperties): React.CSSProperties => ({
  maxWidth: MAX,
  marginInline: "auto",
  paddingInline: 24,
  ...extra,
});

/** Small static mock used inside feature blocks. */
function MockPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-surface-card p-5 shadow-md" style={{ animation: "none" }}>
      {children}
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      {/* 1 — Hero */}
      <section style={section({ paddingTop: 64, paddingBottom: 72 })}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="flex flex-col gap-6">
            <Eyebrow>AI Gizli Müşteri</Eyebrow>
            <h1
              style={{
                font: "var(--fw-bold) var(--text-5xl)/1.08 var(--font-display)",
                letterSpacing: "var(--ls-tight)",
                color: "var(--foreground)",
                margin: 0,
              }}
            >
              Satış ekibinizi <span style={{ color: "var(--primary)" }}>gerçek aramalarla</span> test edin
            </h1>
            <p style={{ font: "var(--text-xl)", color: "var(--muted-foreground)", lineHeight: 1.55, margin: 0, maxWidth: 560 }}>
              AI gizli müşteri, satış hattınızı arayıp temsilcinizi gerçek bir senaryoyla test eder;
              çağrı otomatik puanlanır, transkript ve ses kaydıyla raporlanır.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="#cta">Demo İste</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#nasil">Nasıl çalışır?</Link>
              </Button>
            </div>
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2"
              style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}
            >
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} /> KVKK uyumlu</span>
              <span className="inline-flex items-center gap-1.5"><Lock size={14} /> Kayıtlı & şifreli</span>
              <span className="inline-flex items-center gap-1.5"><Repeat size={14} /> Çok markalı</span>
            </div>
          </Reveal>
          <Reveal delay={120} className="flex justify-center lg:justify-end">
            <HeroAuditCard />
          </Reveal>
        </div>
      </section>

      {/* 2 — Logo marquee */}
      <section style={section({ paddingBlock: 24 })}>
        <LogoMarquee />
      </section>

      {/* 3 — How it works */}
      <section id="nasil" style={section({ paddingBlock: 88 })}>
        <SectionTitle
          eyebrow="Nasıl çalışır"
          title="Üç adımda otomatik gizli müşteri denetimi"
          description="Senaryoyu bir kez kurun; sistem arar, puanlar ve raporlar."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <StepCard n="01" icon={<PhoneCall size={18} />} title="AI arar & test eder" body="Gizli müşteri senaryosuyla satış hattınızı arar, temsilciyle gerçek bir konuşma yürütür — kimse bunun bir test olduğunu bilmez." />
          <StepCard n="02" delay={80} icon={<ClipboardCheck size={18} />} title="Transkript & puanlama" body="Çağrı transkribe edilir, ses kaydı arşivlenir ve 6 kritere göre ağırlıklı rubrikle otomatik puanlanır." />
          <StepCard n="03" delay={160} icon={<LineChart size={18} />} title="Rapor & koçluk" body="Skor, güçlü/zayıf yönler ve kırmızı bayraklar panoya düşer; trendleri izleyip ekibi koçlayın." />
        </div>
      </section>

      {/* 4 — Feature blocks */}
      <section id="urun" style={section({ paddingBlock: 24 })}>
        <div className="flex flex-col gap-20">
          <FeatureBlock
            eyebrow="Senaryolar"
            title="Gerçekçi gizli müşteri senaryoları"
            body="Persona, hedef, açılış cümlesi, itirazlar ve sorulacaklar ile senaryonuzu kurun. AI, TR veya EN olarak doğal bir alıcı gibi konuşur ve itirazları gündeme getirir."
            pills={["TR + EN", "İtiraz yönetimi", "Özelleştirilebilir persona"]}
            visual={
              <MockPanel>
                <Eyebrow>Senaryo</Eyebrow>
                <div className="mt-2" style={{ font: "var(--text-h3)", color: "var(--foreground)" }}>Fiyat odaklı alıcı</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["pahalı", "rakip daha ucuz", "düşüneyim"].map((o) => (
                    <Pill key={o}>{o}</Pill>
                  ))}
                </div>
              </MockPanel>
            }
          />
          <FeatureBlock
            flip
            eyebrow="Denetim"
            title="Otomatik puanlama & audit"
            body="Her çağrı ağırlıklı rubrikle 0–100 puanlanır. Karşılama, ihtiyaç analizi, ürün bilgisi, itiraz yönetimi, kapanış ve ton ayrı ayrı ölçülür; kırmızı bayraklar işaretlenir."
            pills={["6 kriter rubrik", "Kırmızı bayraklar", "Geçti / İnceleme / Başarısız"]}
            visual={
              <MockPanel>
                <div className="flex items-center justify-between">
                  <span style={{ font: "var(--text-label)", color: "var(--foreground)" }}>Genel skor</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 600, color: "var(--score-high)" }}>92</span>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {[["Karşılama", 96], ["İtiraz yönetimi", 74], ["Kapanış", 90]].map(([l, s]) => (
                    <div key={l as string} className="flex flex-col gap-1">
                      <div className="flex justify-between" style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                        <span>{l}</span><span style={{ fontFamily: "var(--font-mono)" }}>{s}</span>
                      </div>
                      <div style={{ height: 6, borderRadius: 999, background: "var(--muted)", overflow: "hidden" }}>
                        <div style={{ width: `${s}%`, height: "100%", background: (s as number) >= 80 ? "var(--score-high)" : "var(--score-mid)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </MockPanel>
            }
          />
          <FeatureBlock
            eyebrow="Zamanlama"
            title="Zamanlama & çok markalı"
            body="Her hedef için ayda 2–3 aramayı iş saatlerine yayarak otomatik planlayın. Birden çok marka ve numarayı tek panelden yönetin."
            pills={["Ayda 2–3 arama", "İş saatleri", "Çok markalı panel"]}
            visual={
              <MockPanel>
                <div className="flex items-center gap-2" style={{ color: "var(--foreground)" }}>
                  <CalendarClock size={18} color="var(--primary)" />
                  <span style={{ font: "var(--text-label)" }}>Yaklaşan aramalar</span>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {["SCKTR · İtiraz senaryosu", "GetCTN · Fiyat senaryosu", "ITR Dubai · Discovery"].map((r) => (
                    <div key={r} className="flex items-center justify-between rounded-md border px-3 py-2" style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
                      <span>{r}</span>
                      <span style={{ fontFamily: "var(--font-mono)" }}>09:00–18:00</span>
                    </div>
                  ))}
                </div>
              </MockPanel>
            }
          />
        </div>
      </section>

      {/* 5 — Metric band */}
      <section id="metrik" style={section({ paddingBlock: 88 })}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard value="6" label="değerlendirme kriteri" />
          <MetricCard value="TR + EN" label="çift dil desteği" delay={60} />
          <MetricCard value="2–3" label="aylık otomatik arama" delay={120} />
          <MetricCard value="< 1 dk" label="çağrı sonrası rapor" delay={180} />
        </div>
      </section>

      {/* 6 — Security / compliance */}
      <section style={section({ paddingBottom: 24 })}>
        <Reveal className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border bg-surface-card px-6 py-5 shadow-sm">
          {[
            { icon: <ShieldCheck size={16} />, label: "KVKK & GDPR uyumlu" },
            { icon: <Lock size={16} />, label: "Ses kaydı gizliliği & şifreleme" },
            { icon: <Repeat size={16} />, label: "Dönüşümlü caller ID" },
            { icon: <Languages size={16} />, label: "Türkçe & İngilizce" },
          ].map((b) => (
            <span key={b.label} className="inline-flex items-center gap-2" style={{ font: "var(--text-label)", color: "var(--muted-foreground)" }}>
              <span style={{ color: "var(--primary)" }}>{b.icon}</span>
              {b.label}
            </span>
          ))}
        </Reveal>
      </section>

      {/* 7 — FAQ */}
      <section id="sss" style={section({ paddingBlock: 88 })}>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow="SSS" title="Sık sorulan sorular" />
          <Accordion
            items={[
              { q: "Temsilci aramanın bir test olduğunu anlar mı?", a: "Hayır. AI gizli müşteri, gerçek bir alıcı gibi doğal konuşur ve testi asla ifşa etmez; böylece temsilcinin gerçek performansını ölçersiniz." },
              { q: "Çağrılar nasıl puanlanıyor?", a: "Her çağrı, senaryonuza tanımladığınız ağırlıklı rubriğe göre (karşılama, ihtiyaç analizi, ürün bilgisi, itiraz yönetimi, kapanış, ton) 0–100 arası otomatik puanlanır." },
              { q: "Türkçe destekliyor mu?", a: "Evet, TR öncelikli; İngilizce de desteklenir. Senaryo dilini seçersiniz, AI o dilde konuşur ve rapor o dilde üretilir." },
              { q: "KVKK açısından uygun mu?", a: "Aramalar kaydedilir ve şifreli saklanır; erişim organizasyonunuza izole edilir. KVKK/GDPR uyumlu süreçler için tasarlandı." },
              { q: "Ne sıklıkla arama yapılıyor?", a: "Her hedef için ayda ortalama 2–3 aramayı iş saatlerine yayacak şekilde otomatik zamanlarız; sıklığı hedef bazında ayarlarsınız." },
            ]}
          />
        </div>
      </section>

      {/* 8 — Closing CTA */}
      <section id="cta" style={section({ paddingBottom: 96 })}>
        <CtaBand title="Satış ekibinizin gerçek performansını ölçmeye hazır mısınız?" ctaLabel="Demo İste" ctaHref="/login" />
        <p className="mt-3 text-center inline-flex w-full items-center justify-center gap-1.5" style={{ font: "var(--text-caption)", color: "var(--muted-foreground)" }}>
          <Flag size={13} /> Kurulum dakikalar içinde · kredi kartı gerekmez
        </p>
      </section>
    </>
  );
}
