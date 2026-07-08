import type { Metadata } from "next";
import { ContentShell, Prose, type Block } from "@/components/marketing/content-shell";

export const metadata: Metadata = {
  title: "İletişim · Mystery Voice",
  description: "Mystery Voice ekibiyle iletişime geçin — demo, satış ve destek.",
};

const blocks: Block[] = [
  {
    p: "Sorularınız, demo talepleriniz veya iş birliği önerileriniz için bize ulaşın. En kısa sürede dönüş yapıyoruz.",
  },
  { h: "E-posta" },
  { p: "Genel & satış: hello@mysteryvoice.app · Destek: destek@mysteryvoice.app" },
  { h: "Demo talebi" },
  {
    p: "15 dakikalık canlı bir demoda, Mystery Voice’un bir aramayı nasıl puanladığını baştan sona izleyebilirsiniz. Ana sayfadaki “Demo İste” butonundan ya da yukarıdaki e-posta üzerinden talep oluşturabilirsiniz.",
  },
  { h: "Çalışma saatleri" },
  { p: "Hafta içi 09:00–18:00 (TSİ). Destek talepleri panel üzerinden 7/24 alınır." },
];

export default function ContactPage() {
  return (
    <ContentShell eyebrow="İletişim" title="Bize ulaşın" subtitle="Demo, satış ve destek için buradayız.">
      <article className="content-article">
        <Prose blocks={blocks} />
      </article>
    </ContentShell>
  );
}
