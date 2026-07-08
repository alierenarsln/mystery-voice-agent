import type { Metadata } from "next";
import { ContentShell, Prose, type Block } from "@/components/marketing/content-shell";

export const metadata: Metadata = {
  title: "Kullanım Şartları · Mystery Voice",
  description: "Mystery Voice hizmetinin kullanım şartları ve koşulları.",
};

const blocks: Block[] = [
  {
    p: "Mystery Voice’u (“Hizmet”) kullanarak aşağıdaki şartları kabul etmiş sayılırsınız. Lütfen bu koşulları dikkatlice okuyun.",
  },
  { h: "1. Hizmetin kapsamı" },
  {
    p: "Mystery Voice, AI gizli müşteri aramaları yaparak satış ekiplerini test eden ve puanlayan bir denetim platformudur. Hizmet, aboneliğinizin kapsamına göre sunulur.",
  },
  { h: "2. Kabul edilebilir kullanım" },
  {
    list: [
      "Hizmeti yalnızca yasalara uygun ve yetkili olduğunuz denetim amaçlarıyla kullanırsınız.",
      "Aramaların yapılacağı numaralar üzerinde denetim yetkiniz bulunmalıdır.",
      "Hizmeti taciz, yanıltma veya izinsiz veri toplama amacıyla kullanamazsınız.",
    ],
  },
  { h: "3. Hesap sorumluluğu" },
  {
    p: "Hesabınızın güvenliğinden ve hesabınız altında gerçekleştirilen işlemlerden siz sorumlusunuz. Yetkisiz kullanım fark ettiğinizde bize bildirmelisiniz.",
  },
  { h: "4. Fikri mülkiyet" },
  {
    p: "Platform, yazılımı ve markası Mystery Voice’a aittir. Denetim aramalarınıza ait veriler ve raporlar ise size aittir.",
  },
  { h: "5. Sorumluluğun sınırlandırılması" },
  {
    p: "Hizmet “olduğu gibi” sunulur. Mystery Voice, yürürlükteki mevzuatın izin verdiği ölçüde, dolaylı zararlardan sorumlu tutulamaz.",
  },
  { h: "6. Değişiklikler" },
  {
    p: "Bu şartları zaman zaman güncelleyebiliriz. Önemli değişiklikleri makul bir süre önce bildiririz; güncel şartlar bu sayfada yayınlanır.",
  },
  {
    p: "Not: Bu metin bilgilendirme amaçlı bir şablondur ve yürürlüğe girmeden önce hukuk danışmanınız tarafından gözden geçirilmelidir.",
  },
];

export default function TermsPage() {
  return (
    <ContentShell eyebrow="Yasal" title="Kullanım Şartları" updated="8 Temmuz 2026">
      <article className="content-article">
        <Prose blocks={blocks} />
      </article>
    </ContentShell>
  );
}
