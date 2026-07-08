import type { Metadata } from "next";
import { ContentShell, Prose, type Block } from "@/components/marketing/content-shell";

export const metadata: Metadata = {
  title: "Hakkımızda · Mystery Voice",
  description: "Mystery Voice; AI gizli müşteri aramalarıyla satış ekiplerini test eden ve puanlayan denetim platformudur.",
};

const blocks: Block[] = [
  {
    p: "Mystery Voice, satış ve müşteri hizmetleri ekiplerinin gerçek performansını ölçmek için kurulmuş bir yapay zekâ denetim platformudur. Amacımız basit: her müşteri temasının, tesadüfe değil ölçülebilir bir standarda dayanmasını sağlamak.",
  },
  { h: "Ne yapıyoruz?" },
  {
    p: "Otomatik AI gizli müşteri aramalarıyla ekipleri sahada test ediyor, her çağrıyı transkript ve ses kaydı üzerinden ağırlıklı bir rubric ile puanlıyoruz. Yöneticilere skor, red flag ve somut koçluk önerilerinden oluşan net raporlar sunuyoruz.",
  },
  { h: "Neden önemli?" },
  {
    p: "Satış eğitimi çoğu zaman öznel gözlemlere dayanır. Mystery Voice, aynı kriterleri tutarlı biçimde uygulayarak denetimi tekrarlanabilir ve adil hale getirir. Böylece ekipler tahminle değil, veriyle gelişir.",
  },
  { h: "İlkelerimiz" },
  {
    list: [
      "Şeffaflık: her skorun arkasında transkript ve ses kaydı vardır.",
      "Gizlilik: veriler şifreli saklanır, KVKK ve GDPR gerekliliklerine uygun işlenir.",
      "Adalet: kriterler sabit, ağırlıklar açıktır; skorlar karşılaştırılabilir kalır.",
    ],
  },
];

export default function AboutPage() {
  return (
    <ContentShell eyebrow="Hakkımızda" title="Satış kalitesini ölçülebilir kılıyoruz" subtitle="AI gizli müşteri aramalarıyla ekiplerinizi gerçek anlarda test edin.">
      <article className="content-article">
        <Prose blocks={blocks} />
      </article>
    </ContentShell>
  );
}
