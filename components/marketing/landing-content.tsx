"use client";

import * as React from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { POSTS } from "@/lib/blog";
import { PostArt } from "@/components/marketing/post-art";
import {
  ShieldCheck,
  Lock,
  Layers,
  CircleCheck,
  PhoneCall,
  Gauge,
  FileText,
  Phone,
  Users,
  ChevronDown,
  ChevronRight,
  Share2,
  Send,
  Mail,
  Headphones,
  CalendarClock,
  PhoneIncoming,
  Filter,
  MessageCircle,
  Bell,
  Star,
} from "lucide-react";

const BRANDS = ["scktr", "globalctn", "getctn", "itrdubai"];

function BrandMark() {
  return (
    <span className="tile">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8v8" />
        <path d="M6.5 4v16" />
        <path d="M10 7v10" />
        <path d="M12.5 12.5l3 3 6.5-8" />
      </svg>
    </span>
  );
}

const FAQ = [
  {
    q: "Aramalar gerçek mi, ekip fark eder mi?",
    a: "Aramalar gerçek telefon görüşmeleridir; AI doğal bir gizli müşteri gibi konuşur. Dönüşümlü caller ID ve rastgele zamanlama sayesinde görüşmeler öngörülemez kalır.",
  },
  {
    q: "Ekip önceden haberdar mı?",
    a: "Bu sizin tercihinize bağlı. Çoğu ekip, gerçek performansı ölçmek için habersiz “gizli müşteri” modunu kullanır; şeffaf denetim için bilgilendirilmiş mod da mevcuttur.",
  },
  {
    q: "Hangi diller destekleniyor?",
    a: "Türkçe ve İngilizce tam destekle sunulur; senaryolar her iki dilde de kurulabilir ve puanlanabilir.",
  },
  {
    q: "Veriler nasıl saklanıyor?",
    a: "Tüm ses kayıtları ve transkriptler şifreli olarak saklanır, KVKK ve GDPR gerekliliklerine uygun işlenir. Erişim rol bazlıdır.",
  },
  {
    q: "Puanlama nasıl çalışıyor?",
    a: "Her senaryo ağırlıklı kriterlerden oluşan bir rubric içerir. AI, transkript ve ses üzerinden her kriteri puanlar; kritik ihlaller red flag olarak işaretlenir ve genel skora yansır.",
  },
  {
    q: "Ayda kaç arama yapılıyor?",
    a: "Hedef başına ayda tipik olarak 2-3 rastgele arama planlanır; planı ekip büyüklüğünüze ve denetim sıklığınıza göre ayarlayabilirsiniz.",
  },
];

const SOLUTIONS = {
  product: [
    { t: "Gizli Müşteri Denetimi", d: "Gerçek aramalarla ekibinizi sahada test edin." },
    { t: "Otomatik Puanlama", d: "Her çağrıyı ağırlıklı rubric ile puanlayın." },
    { t: "Rapor & Koçluk", d: "Skor, red flag ve somut koçluk önerileri." },
  ],
  useCases: [
    { t: "Satış Ekibi Denetimi", d: "Satış görüşmelerini standartlaştırın." },
    { t: "Müşteri Hizmetleri QA", d: "Destek çağrılarının kalitesini ölçün." },
    { t: "Onboarding & Sertifikasyon", d: "Yeni ekibi gerçek senaryolarla yetiştirin." },
    { t: "İşe Alım Değerlendirme", d: "Adayları objektif, tekrarlanabilir ölçün." },
    { t: "Uyum & Mevzuat Denetimi", d: "Kritik ihlalleri red flag olarak yakalayın." },
  ],
  industries: [
    { t: "Lojistik & Nakliye", d: "Operasyon yoğun ekiplerde tutarlı denetim." },
    { t: "B2B SaaS", d: "Karmaşık satış hunilerinde kalite kontrolü." },
    { t: "Çağrı Merkezleri", d: "Yüksek hacimli çağrılarda örnekleme denetimi." },
    { t: "Finans & Danışmanlık", d: "Mevzuata duyarlı görüşmelerde güvence." },
  ],
};

const PRODUCTS = [
  { icon: <PhoneCall size={20} />, t: "Gizli Müşteri Denetimi", d: "Satış ekibini gerçek aramalarla test edip rubriğe göre puanlar." },
  { icon: <Headphones size={20} />, t: "Gelen Destek Ajanı", d: "Sık soruları bilgi tabanından 7/24 yanıtlar, gerekince insana aktarır." },
  { icon: <CalendarClock size={20} />, t: "Randevu / Booking", d: "Takvim müsaitliğini kontrol edip randevu oluşturur ve onay gönderir." },
  { icon: <PhoneIncoming size={20} />, t: "Web Geri-Arama", d: "Sitene gömülen widget'tan gelen numarayı saniyeler içinde geri arar." },
  { icon: <Filter size={20} />, t: "Lead Niteleme", d: "Gelen leadleri BANT ile niteler, sıcak olanı satış ekibine devreder." },
  { icon: <MessageCircle size={20} />, t: "WhatsApp Ajanı", d: "WhatsApp'tan gelen yazılı sorulara bilgi tabanından anında yanıt verir." },
  { icon: <Bell size={20} />, t: "Hatırlatma / Takip", d: "Randevu, ödeme veya eksik evrak için otomatik hatırlatma araması yapar." },
  { icon: <Star size={20} />, t: "Feedback / Anket", d: "Çağrı sonu memnuniyeti (CSAT) ölçer, özet ve temaları ekibe raporlar." },
];

const ROLES = [
  {
    key: "Satış Müdürü",
    h: "Ekiplerinizin gerçek performansını, veriyle görün",
    points: [
      ["Zayıf halkayı erken yakalayın", "Hangi ekip hangi kriterde düşüyor, tek panelde görün."],
      ["Kararı tahmine değil skora dayandırın", "Tutarlı rubric ile ekipler arası adil karşılaştırma."],
      ["Trendi izleyin", "Denetim turları arasında gelişimi net takip edin."],
    ],
  },
  {
    key: "Kalite Ekibi",
    h: "Denetimi standartlaştırın, öznellikten çıkarın",
    points: [
      ["Sabit kriter, açık ağırlık", "Aynı davranış her çağrıda aynı puanlanır."],
      ["Red flag disiplini", "Kritik ihlaller skordan bağımsız işaretlenir."],
      ["Kanıtlı skorlar", "Her puanın arkasında transkript ve ses kaydı vardır."],
    ],
  },
  {
    key: "Ekip Lideri",
    h: "Her yöneticiyi daha iyi bir koça dönüştürün",
    points: [
      ["Hazır koçluk önerileri", "Her çağrı için somut, uygulanabilir geri bildirim."],
      ["Bire bir görüşmeye hazır girin", "Dakikalar içinde odaklanacağınız noktalar."],
      ["Gelişimi ölçün", "Koçluğun sonuca etkisini takip edin."],
    ],
  },
  {
    key: "İK & İşe Alım",
    h: "Adayları gerçek satış anlarıyla değerlendirin",
    points: [
      ["Objektif değerlendirme", "Herkes aynı senaryo ve aynı rubric ile ölçülür."],
      ["Tekrarlanabilir süreç", "Mülakat sonuçları karşılaştırılabilir kalır."],
      ["Hızlı eleme", "Uygun adayı sahaya çıkmadan görün."],
    ],
  },
  {
    key: "Temsilci",
    h: "Kör noktalarını gör, kendini geliştir",
    points: [
      ["Baskı altında pratik", "Gerçekçi itirazlarla güvenli ortamda çalış."],
      ["Net geri bildirim", "Neyi iyi yaptın, nerede geliştirmelisin — açıkça."],
      ["Kendi hızında ilerle", "Skorunu takip et, hedefe odaklan."],
    ],
  },
];

export function LandingContent() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const [open, setOpen] = React.useState(0);
  const [signedIn, setSignedIn] = React.useState(false);
  const [mega, setMega] = React.useState(false);
  const [role, setRole] = React.useState(0);

  // Demo request form
  const [demo, setDemo] = React.useState({ name: "", email: "", company: "", phone: "", message: "", website: "" });
  const [demoBusy, setDemoBusy] = React.useState(false);
  const [demoDone, setDemoDone] = React.useState(false);
  const [demoErr, setDemoErr] = React.useState("");

  async function submitDemo(e: React.FormEvent) {
    e.preventDefault();
    setDemoBusy(true);
    setDemoErr("");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(demo),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "Bir hata oluştu");
      setDemoDone(true);
    } catch (err) {
      setDemoErr(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setDemoBusy(false);
    }
  }

  // Reflect auth in the nav: signed-in visitors see "Panele git" → /app.
  React.useEffect(() => {
    createSupabaseBrowserClient()
      .auth.getSession()
      .then(({ data }) => setSignedIn(!!data.session))
      .catch(() => {});
  }, []);

  // Deterministic hero waveform heights (SSR-safe).
  // Integer heights → identical string on server & client (no hydration mismatch).
  const waveBars = React.useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const base = 30 + Math.sin(i / 2.4) * 22 + ((i * 37) % 18);
        return Math.round(Math.max(12, Math.min(96, base)));
      }),
    []
  );

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Nav scrolled state
    const nav = navRef.current;
    const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Reveal
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    root.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

    // Hero score ring + counter
    const arc = root.querySelector<SVGCircleElement>("#heroArc");
    const scoreEl = root.querySelector<HTMLElement>("#heroScore");
    const card = root.querySelector(".audit-card");
    const C = 263.9;
    const target = 92;
    if (card && arc && scoreEl) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            arc.style.strokeDashoffset = String(C * (1 - target / 100));
            if (reduce) {
              scoreEl.textContent = String(target);
            } else {
              const t0 = Date.now();
              const dur = 1400;
              const id = setInterval(() => {
                const p = Math.min(1, (Date.now() - t0) / dur);
                const e = 1 - Math.pow(1 - p, 3);
                scoreEl.textContent = String(Math.round(e * target));
                if (p >= 1) clearInterval(id);
              }, 32);
            }
            io.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      io.observe(card);
    }

    // Metric counters
    const metricEls = root.querySelectorAll<HTMLElement>("[data-count]");
    const mio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const goal = parseFloat(el.dataset.count || "0");
          const suffix = el.dataset.suffix || "";
          if (reduce) {
            el.textContent = goal + suffix;
          } else {
            const t0 = Date.now();
            const dur = 1200;
            const id = setInterval(() => {
              const p = Math.min(1, (Date.now() - t0) / dur);
              const val = Math.round((1 - Math.pow(1 - p, 3)) * goal);
              el.textContent = val + suffix;
              if (p >= 1) clearInterval(id);
            }, 32);
          }
          mio.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    metricEls.forEach((el) => mio.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealIO.disconnect();
      mio.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef}>
      {/* NAV */}
      <header className="nav" ref={navRef}>
        <div className="wrap nav-inner">
          <Link className="brand" href="/">
            <BrandMark />
            <span>
              Mystery<span style={{ color: "var(--primary)" }}>Voice</span>
            </span>
          </Link>
          <nav className="nav-menu">
            <div
              className="mega-wrap"
              onMouseEnter={() => setMega(true)}
              onMouseLeave={() => setMega(false)}
            >
              <button
                type="button"
                className={`mega-trigger${mega ? " on" : ""}`}
                aria-expanded={mega}
                onClick={() => setMega((v) => !v)}
              >
                Çözümler <ChevronDown size={15} className="chev" />
              </button>
              <div className={`mega${mega ? " open" : ""}`} role="menu">
                <div className="mega-cols">
                  <div className="mega-col">
                    <span className="mega-h">Ürün</span>
                    {SOLUTIONS.product.map((x) => (
                      <a href="#nasil" key={x.t} onClick={() => setMega(false)}>
                        <b>{x.t}</b>
                        <span>{x.d}</span>
                      </a>
                    ))}
                  </div>
                  <div className="mega-col">
                    <span className="mega-h">Kullanım Alanları</span>
                    {SOLUTIONS.useCases.map((x) => (
                      <a href="#nasil" key={x.t} onClick={() => setMega(false)}>
                        <b>{x.t}</b>
                        <span>{x.d}</span>
                      </a>
                    ))}
                  </div>
                  <div className="mega-col">
                    <span className="mega-h">Sektörler</span>
                    {SOLUTIONS.industries.map((x) => (
                      <a href="#nasil" key={x.t} onClick={() => setMega(false)}>
                        <b>{x.t}</b>
                        <span>{x.d}</span>
                      </a>
                    ))}
                  </div>
                  <div className="mega-promo">
                    <span className="mega-h">Ürün kataloğu</span>
                    <p>Sesli ajan ürünlerini panelden yönetin: prompt, bilgi tabanı, telefon.</p>
                    <Link className="btn btn-primary btn-sm" href="/login" onClick={() => setMega(false)}>
                      Panele git
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <a href="#nasil">Nasıl çalışır</a>
            <a href="#urunler">Ürünler</a>
            <Link href="/fiyatlandirma">Fiyatlandırma</Link>
            <a href="#blog">Blog</a>
            <a href="#faq">SSS</a>
          </nav>
          <div className="nav-right">
            <Link className="login" href={signedIn ? "/app" : "/login"}>
              {signedIn ? "Panele git" : "Giriş"}
            </Link>
            <a className="btn btn-primary btn-sm" href="#cta">
              Demo İste
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow reveal">AI Gizli Müşteri</span>
            <h1 className="display reveal d1">
              Satış ekibinizi <em>gerçek</em> aramalarla test edin
            </h1>
            <p className="lead reveal d2" style={{ maxWidth: 520 }}>
              Mystery Voice, otomatik AI gizli müşteri aramalarıyla ekibinizi sahada test eder;
              her çağrıyı transkript ve ses kaydı üzerinden puanlar, müdürünüze rapor ve koçluk çıkarır.
            </p>
            <div className="hero-cta reveal d2">
              <a className="btn btn-primary" href="#cta">
                Demo İste
              </a>
              <a className="btn btn-ghost" href="#nasil">
                Nasıl çalışır?
              </a>
            </div>
            <div className="trust reveal d3">
              <span>
                <ShieldCheck size={15} /> KVKK uyumlu
              </span>
              <span>
                <Lock size={15} /> Kayıtlı &amp; şifreli
              </span>
              <span>
                <Layers size={15} /> Çok markalı
              </span>
            </div>
          </div>

          <div className="reveal d2">
            <div className="audit-card">
              <div className="audit-top">
                <div className="audit-meta">
                  <span className="dot" />
                  <span className="mono-num" style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                    #CALL-20481
                  </span>
                </div>
                <span className="audit-badge">
                  <CircleCheck size={13} /> Geçti
                </span>
              </div>
              <div className="score-row">
                <div className="score-ring">
                  <svg width="96" height="96" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="48" cy="48" r="42" fill="none" stroke="var(--muted)" strokeWidth="9" />
                    <circle
                      id="heroArc"
                      cx="48"
                      cy="48"
                      r="42"
                      fill="none"
                      stroke="var(--score-high)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="263.9"
                      strokeDashoffset="263.9"
                      style={{ transition: "stroke-dashoffset 1.4s var(--ease-out)" }}
                    />
                  </svg>
                  <span className="val" id="heroScore">
                    0
                  </span>
                </div>
                <div className="crit">
                  {[
                    ["Karşılama", 95, "var(--score-high)"],
                    ["İhtiyaç analizi", 84, "var(--score-high)"],
                    ["İtiraz karşılama", 78, "var(--score-mid)"],
                  ].map(([l, s, c]) => (
                    <div className="crit-row" key={l as string}>
                      <div className="t">
                        {l} <b>{s}</b>
                      </div>
                      <div className="bar">
                        <i style={{ width: `${s}%`, background: c as string }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="wave" aria-hidden="true">
                {waveBars.map((h, i) => (
                  <i
                    key={i}
                    className="mv-wave-i"
                    style={{
                      height: `${h}%`,
                      animation: `mvWaveBar 1.1s ease-in-out ${(i * 0.045).toFixed(2)}s infinite alternate`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-sec">
        <div className="wrap">
          <div className="marquee-label">Kalite ekiplerinin güvendiği platform</div>
          <div className="marquee">
            <div className="marquee-track">
              {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
                <span key={i}>{b}</span>
              ))}
            </div>
          </div>
          <div className="marquee rev">
            <div className="marquee-track">
              {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
                <span key={i}>{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="nasil">
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">Nasıl çalışır</span>
            <h2 className="h2">Üç adımda satış kalitesi denetimi</h2>
            <p className="lead">Kurulum yok, script yok. Numaraları ekleyin; gerisini Mystery Voice yürütür.</p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <div className="ico"><PhoneCall size={20} /></div>
              <span className="num">01</span>
              <h3>AI arar &amp; test eder</h3>
              <p>Gerçekçi senaryolarla ekibinizi arar, gizli müşteri gibi konuşur — TR ve EN dahil.</p>
            </div>
            <div className="step reveal d1">
              <div className="ico"><Gauge size={20} /></div>
              <span className="num">02</span>
              <h3>Otomatik puanlanır</h3>
              <p>Her çağrı transkript ve ses kaydıyla, ağırlıklı rubric üzerinden puanlanır.</p>
            </div>
            <div className="step reveal d2">
              <div className="ico"><FileText size={20} /></div>
              <span className="num">03</span>
              <h3>Rapor &amp; koçluk</h3>
              <p>Müdür; skor, red flag’ler ve somut koçluk önerileriyle net bir rapor alır.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE BLOCKS */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="feature">
            <div className="feature-copy reveal">
              <span className="eyebrow">Senaryolar</span>
              <h3>Gerçekçi gizli müşteri senaryoları</h3>
              <p>
                Karşılamadan itiraz yönetimine, ihtiyaç analizinden kapanışa kadar ekibinizi gerçek satış
                anlarında test edin. Dilediğiniz senaryoyu dakikalar içinde kurun.
              </p>
              <div className="pill-row">
                <span className="pill">TR / EN</span>
                <span className="pill">İtiraz yönetimi</span>
                <span className="pill">Karşılama</span>
                <span className="pill">Kapanış</span>
              </div>
            </div>
            <div className="feature-media reveal d1">
              <div className="audit-top">
                <span className="mono-num" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  Senaryo · İtiraz karşılama
                </span>
                <span className="pill" style={{ padding: "3px 9px", fontSize: 11 }}>
                  Aktif
                </span>
              </div>
              <div className="tx">
                <div className="tx-line tx-shop">
                  <span className="ts">00:31</span>
                  <span className="bub">Rakibiniz daha ucuz teklif verdi, neden sizi seçelim?</span>
                </div>
                <div className="tx-line tx-flag">
                  <span className="ts">00:45</span>
                  <span className="bub">“O konuda net bir bilgim yok, sonra dönerim.” — red flag</span>
                </div>
                <div className="tx-line tx-agent">
                  <span className="ts">01:28</span>
                  <span className="bub">Değer odaklı doğru yanıt: ROI ve destek farkı vurgulandı.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="feature rev">
            <div className="feature-copy reveal">
              <span className="eyebrow">Puanlama &amp; Audit</span>
              <h3>Otomatik puanlama &amp; denetim</h3>
              <p>
                Her arama ağırlıklı kriter rubric’i üzerinden puanlanır; kritik ihlaller “red flag” olarak
                işaretlenir. Skorlar tutarlı, tekrarlanabilir ve denetlenebilir.
              </p>
              <div className="pill-row">
                <span className="pill">6 kriter rubric</span>
                <span className="pill">Red flag’ler</span>
                <span className="pill">Ağırlıklı skor</span>
              </div>
            </div>
            <div className="feature-media reveal d1">
              <div className="audit-top">
                <span className="mono-num" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  Kriter puanları
                </span>
                <span className="mono-num" style={{ fontSize: 20, color: "var(--foreground)" }}>
                  82<span style={{ fontSize: 12, color: "var(--muted-foreground)" }}> / 100</span>
                </span>
              </div>
              <div className="crit" style={{ gap: 12 }}>
                {[
                  ["Kimlik & açılış", 95, "var(--score-high)"],
                  ["İhtiyaç analizi", 78, "var(--score-mid)"],
                  ["İtiraz karşılama", 42, "var(--score-low)"],
                  ["Kapanış & takip", 81, "var(--score-high)"],
                ].map(([l, s, c]) => (
                  <div className="crit-row" key={l as string}>
                    <div className="t">
                      {l} <b>{s}</b>
                    </div>
                    <div className="bar">
                      <i style={{ width: `${s}%`, background: c as string }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="feature">
            <div className="feature-copy reveal">
              <span className="eyebrow">Zamanlama</span>
              <h3>Zamanlama &amp; çok markalı denetim</h3>
              <p>
                Ayda 2-3 rastgele arama planlayın; birden fazla marka ve ekibi tek panelden yönetin.
                Dönüşümlü caller ID ile aramalar doğal ve öngörülemez kalır.
              </p>
              <div className="pill-row">
                <span className="pill">Ayda 2-3 arama</span>
                <span className="pill">Rastgele zamanlama</span>
                <span className="pill">Çoklu marka</span>
              </div>
            </div>
            <div className="feature-media reveal d1">
              <div className="audit-top">
                <span className="mono-num" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  Bu hafta
                </span>
                <span className="pill" style={{ padding: "3px 9px", fontSize: 11 }}>
                  5 planlı
                </span>
              </div>
              <div className="crit" style={{ gap: 10 }}>
                {[
                  ["Pzt 09:00", "Karşılama testi · 12 hedef"],
                  ["Çar 14:30", "İtiraz karşılama · 9 hedef"],
                  ["Cum 11:00", "Uyum & mevzuat · 20 hedef"],
                ].map(([d, t]) => (
                  <div
                    className="tx-line"
                    key={d}
                    style={{ gridTemplateColumns: "52px 1fr", alignItems: "center" }}
                  >
                    <span className="mono-num" style={{ fontSize: 12, color: "var(--primary)" }}>
                      {d}
                    </span>
                    <span style={{ fontSize: 13 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="urunler">
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">Ürünler</span>
            <h2 className="h2">Tek platform, bir sesli ajan ailesi</h2>
            <p className="lead">
              Gelen destekten randevuya, geri-aramadan gizli müşteriye — hepsi aynı panelden kurulur, yönetilir ve puanlanır.
            </p>
          </div>
          <div className="product-grid">
            {PRODUCTS.map((p, i) => (
              <div className={`product-card reveal${i % 4 ? ` d${i % 4}` : ""}`} key={p.t}>
                <span className="product-ico">{p.icon}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section id="roller" style={{ background: "var(--surface-page)" }}>
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">Herkes için</span>
            <h2 className="h2">Gelir ekibinizdeki <em>herkes</em> için</h2>
            <p className="lead">Farklı roller, farklı ihtiyaçlar. Mystery Voice hepsine tek panelden hizmet eder.</p>
          </div>

          <div className="role-tabs reveal">
            {ROLES.map((r, i) => (
              <button
                key={r.key}
                className={`role-tab${role === i ? " on" : ""}`}
                onClick={() => setRole(i)}
              >
                {r.key}
              </button>
            ))}
          </div>

          <div className="role-panel reveal">
            <div className="role-copy">
              <h3>{ROLES[role].h}</h3>
              <div className="role-points">
                {ROLES[role].points.map(([t, d]) => (
                  <div className="role-point" key={t}>
                    <span className="role-ico"><CircleCheck size={18} /></span>
                    <div>
                      <b>{t}</b>
                      <p>{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="role-media">
              <div className="audit-top">
                <span className="mono-num" style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                  {ROLES[role].key} · panel
                </span>
                <span className="pill" style={{ padding: "3px 9px", fontSize: 11 }}>
                  Canlı
                </span>
              </div>
              <div className="crit" style={{ gap: 12, marginTop: 14 }}>
                {[
                  ["Karşılama", 92, "var(--score-high)"],
                  ["İhtiyaç analizi", 80, "var(--score-high)"],
                  ["İtiraz karşılama", 61, "var(--score-mid)"],
                  ["Kapanış", 74, "var(--score-mid)"],
                ].map(([l, s, c]) => (
                  <div className="crit-row" key={l as string}>
                    <div className="t">
                      {l} <b>{s}</b>
                    </div>
                    <div className="bar">
                      <i style={{ width: `${s}%`, background: c as string }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS BAND */}
      <section className="metrics" id="metrics">
        <div className="wrap">
          <div className="sec-head reveal" style={{ marginBottom: 44 }}>
            <span className="eyebrow">Rakamlarla</span>
            <h2 className="h2">Denetime hazır, ilk günden</h2>
          </div>
          <div className="grid">
            <div className="metric reveal">
              <span className="n" data-count="6">
                0
              </span>
              <span className="l">Ağırlıklı puanlama kriteri</span>
            </div>
            <div className="metric reveal d1">
              <span className="n">TR + EN</span>
              <span className="l">Desteklenen arama dilleri</span>
            </div>
            <div className="metric reveal d2">
              <span className="n">
                2–3<span style={{ fontSize: 22 }}> /ay</span>
              </span>
              <span className="l">Hedef başına rastgele arama</span>
            </div>
            <div className="metric reveal d3">
              <span className="n" data-count="100" data-suffix="%">
                0
              </span>
              <span className="l">Aramaların kayıt oranı</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section id="guvenlik">
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">Güvenlik &amp; Uyum</span>
            <h2 className="h2">Denetim verisi, denetime yakışır güvenlikte</h2>
          </div>
          <div className="sec-badges">
            {[
              { icon: <ShieldCheck size={20} />, label: "KVKK & GDPR uyumlu" },
              { icon: <Lock size={20} />, label: "Şifreli ses kaydı & saklama" },
              { icon: <Phone size={20} />, label: "Dönüşümlü caller ID" },
              { icon: <Users size={20} />, label: "Rol bazlı erişim kontrolü" },
            ].map((b, i) => (
              <div className={`sbadge reveal${i ? ` d${i}` : ""}`} key={b.label}>
                <span className="ico">{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ background: "var(--surface-page)" }}>
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">SSS</span>
            <h2 className="h2">Sık sorulan sorular</h2>
          </div>
          <div className="faq">
            {FAQ.map((it, i) => {
              const isOpen = open === i;
              return (
                <div className="qa" key={i} aria-expanded={isOpen}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)}>
                    {it.q}
                    <ChevronDown size={18} className="chev" />
                  </button>
                  <div className="ans" style={{ maxHeight: isOpen ? 280 : 0 }}>
                    <p>{it.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog">
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">Blog</span>
            <h2 className="h2">Satış kalitesi üzerine yazılar</h2>
            <p className="lead">Gizli müşteri, çağrı denetimi ve satış koçluğu üzerine kısa rehberler.</p>
          </div>
          <div className="blog-grid">
            {POSTS.map((p, i) => (
              <Link
                className={`post reveal${i ? ` d${i}` : ""}`}
                href={`/blog/${p.slug}`}
                key={p.slug}
              >
                <div className="post-thumb" aria-hidden="true">
                  <PostArt kind={p.art} />
                </div>
                <div className="post-body">
                  <div className="post-meta">
                    <span className="pill">{p.tag}</span>
                    <span>{p.read} okuma</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="post-more">
                    Devamını oku <ChevronRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA — Demo İste form */}
      <section className="cta-band" id="cta">
        <div className="wrap reveal">
          <h2 className="h2">Ekibinizin gerçek performansını görün</h2>
          <p className="lead">
            15 dakikalık bir demo ile Mystery Voice’un aramaları nasıl puanladığını canlı izleyin.
          </p>

          <div className="demo-card">
            {demoDone ? (
              <div className="demo-done">
                <span className="demo-check">✓</span>
                <h3>Talebiniz alındı</h3>
                <p>Ekibimiz en kısa sürede sizinle demo için iletişime geçecek. Teşekkürler!</p>
              </div>
            ) : (
              <form className="demo-form" onSubmit={submitDemo}>
                <div className="demo-row">
                  <div className="demo-field">
                    <label>Ad Soyad</label>
                    <input value={demo.name} onChange={(e) => setDemo({ ...demo, name: e.target.value })} placeholder="Adınız" />
                  </div>
                  <div className="demo-field">
                    <label>İş e-postası *</label>
                    <input type="email" required value={demo.email} onChange={(e) => setDemo({ ...demo, email: e.target.value })} placeholder="siz@firma.com" />
                  </div>
                </div>
                <div className="demo-row">
                  <div className="demo-field">
                    <label>Şirket</label>
                    <input value={demo.company} onChange={(e) => setDemo({ ...demo, company: e.target.value })} placeholder="Şirket adı" />
                  </div>
                  <div className="demo-field">
                    <label>Telefon</label>
                    <input type="tel" value={demo.phone} onChange={(e) => setDemo({ ...demo, phone: e.target.value })} placeholder="+90 5xx xxx xx xx" />
                  </div>
                </div>
                <div className="demo-field">
                  <label>Mesaj (opsiyonel)</label>
                  <textarea rows={3} value={demo.message} onChange={(e) => setDemo({ ...demo, message: e.target.value })} placeholder="İhtiyacınızı kısaca yazın" />
                </div>
                {/* honeypot */}
                <input
                  value={demo.website}
                  onChange={(e) => setDemo({ ...demo, website: e.target.value })}
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
                />
                {demoErr && <p className="demo-err">{demoErr}</p>}
                <button className="btn btn-primary" type="submit" disabled={demoBusy} style={{ height: 48, fontSize: 16, justifyContent: "center" }}>
                  {demoBusy ? "Gönderiliyor…" : "Demo İste"}
                </button>
                <p className="demo-note">Kredi kartı gerekmez. Bilgileriniz KVKK’ya uygun işlenir.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <Link className="brand" href="/">
                <BrandMark />
                <span>
                  Mystery<span style={{ color: "var(--primary)" }}>Voice</span>
                </span>
              </Link>
              <p>AI gizli müşteri aramalarıyla satış ve destek ekibinizi test eden, puanlayan çok-markalı denetim platformu.</p>
              <div className="foot-trust">
                <span className="pill">KVKK</span>
                <span className="pill">GDPR</span>
                <span className="pill">Şifreli</span>
              </div>
            </div>
            <div className="foot-col">
              <h4>Ürün</h4>
              <a href="#nasil">Gizli Müşteri Denetimi</a>
              <a href="#nasil">Otomatik Puanlama</a>
              <a href="#nasil">Rapor & Koçluk</a>
              <Link href="/fiyatlandirma">Fiyatlandırma</Link>
            </div>
            <div className="foot-col">
              <h4>Kullanım Alanları</h4>
              <a href="#nasil">Satış Ekibi Denetimi</a>
              <a href="#nasil">Müşteri Hizmetleri QA</a>
              <a href="#nasil">Onboarding & Sertifikasyon</a>
              <a href="#nasil">İşe Alım Değerlendirme</a>
            </div>
            <div className="foot-col">
              <h4>Sektörler</h4>
              <a href="#nasil">Lojistik & Nakliye</a>
              <a href="#nasil">B2B SaaS</a>
              <a href="#nasil">Çağrı Merkezleri</a>
              <a href="#nasil">Finans & Danışmanlık</a>
            </div>
            <div className="foot-col">
              <h4>Şirket</h4>
              <Link href="/hakkimizda">Hakkımızda</Link>
              <Link href="/iletisim">İletişim</Link>
              <Link href="/blog">Blog</Link>
              <a href="#faq">SSS</a>
            </div>
            <div className="foot-col">
              <h4>Yasal</h4>
              <Link href="/kvkk">KVKK</Link>
              <Link href="/gizlilik">Gizlilik</Link>
              <Link href="/kullanim-sartlari">Kullanım Şartları</Link>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 Mystery Voice. Tüm hakları saklıdır.</span>
            <div className="foot-social">
              <a href="#" aria-label="LinkedIn">
                <Share2 size={16} />
              </a>
              <a href="#" aria-label="X">
                <Send size={16} />
              </a>
              <a href="mailto:hello@mysteryvoice.app" aria-label="E-posta">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
