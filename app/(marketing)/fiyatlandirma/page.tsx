import Link from "next/link";
import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { ContentShell } from "@/components/marketing/content-shell";

export const metadata: Metadata = {
  title: "Fiyatlandırma · Mystery Voice",
  description: "Ücretsiz demo ile başlayın, kurumsal ihtiyaçlar için özel plana geçin.",
};

const STARTER = [
  "3 senaryoya kadar gizli müşteri araması",
  "TR + EN arama desteği",
  "Otomatik puanlama (6 kriterli rubric)",
  "Transkript & ses kaydı",
  "Red flag tespiti",
  "Temel skor raporu",
  "Tek marka / tek ekip",
];

const ENTERPRISE = [
  "Başlangıç’taki her şey",
  "Sınırsız senaryo & arama",
  "Çok-markalı, çok-ekipli panel",
  "Özel rubric oluşturucu",
  "Zamanlama & otomatik cron",
  "Düşük-skor & red flag uyarıları (Slack/webhook)",
  "Rol bazlı erişim kontrolü",
  "Tekli oturum açma (SSO)",
  "API & veri dışa aktarma",
  "Dönüşümlü caller ID",
  "Öncelikli destek & kurulum",
];

const FAQ = [
  {
    q: "Mystery Voice kendi satış sürecimize göre özelleştirilebilir mi?",
    a: "Evet. Senaryolar ve puanlama rubric’i markanıza, ürününüze ve satış metodolojinize göre tümüyle özelleştirilebilir.",
  },
  {
    q: "Kurulum ve onboarding ne kadar sürer?",
    a: "Numaralarınızı ve senaryolarınızı ekledikten sonra dakikalar içinde ilk aramayı planlayabilirsiniz; script veya karmaşık entegrasyon gerekmez.",
  },
  {
    q: "Hangi diller destekleniyor?",
    a: "Türkçe ve İngilizce tam destekle sunulur; senaryolar her iki dilde kurulup puanlanabilir.",
  },
  {
    q: "Fiyatlandırma nasıl belirleniyor?",
    a: "Başlangıç planı ücretsiz demo olarak sunulur. Kurumsal plan; ekip sayısı, marka sayısı ve aylık arama hacmine göre size özel fiyatlandırılır.",
  },
];

export default function PricingPage() {
  return (
    <ContentShell
      eyebrow="Fiyatlandırma"
      title="Denetime hazır, ilk günden"
      subtitle="Ücretsiz demo ile başlayın; kurumsal ihtiyaçlar büyüdükçe özel plana geçin. Kredi kartı gerekmez."
      wide
      center
    >
      <div className="price-grid">
        <div className="price-card">
          <div className="price-head">
            <h3>Başlangıç</h3>
            <span className="price-tag">Ücretsiz demo</span>
          </div>
          <Link className="btn btn-ghost price-cta" href="/login">
            Ücretsiz dene
          </Link>
          <ul className="price-list">
            {STARTER.map((f) => (
              <li key={f}>
                <CircleCheck size={16} /> {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="price-card featured">
          <div className="price-head">
            <h3>Kurumsal</h3>
            <span className="price-tag">Size özel</span>
          </div>
          <Link className="btn btn-primary price-cta" href="/iletisim">
            Demo İste
          </Link>
          <ul className="price-list">
            {ENTERPRISE.map((f) => (
              <li key={f}>
                <CircleCheck size={16} /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="price-faq">
        <h2 className="h2" style={{ marginBottom: 8 }}>Sık sorulan sorular</h2>
        {FAQ.map((it) => (
          <div className="price-qa" key={it.q}>
            <h4>{it.q}</h4>
            <p>{it.a}</p>
          </div>
        ))}
      </div>
    </ContentShell>
  );
}
