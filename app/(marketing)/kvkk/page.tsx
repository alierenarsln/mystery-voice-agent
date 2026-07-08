import type { Metadata } from "next";
import { ContentShell, Prose, type Block } from "@/components/marketing/content-shell";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni · Mystery Voice",
  description: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.",
};

const blocks: Block[] = [
  {
    p: "İşbu Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, Mystery Voice (“Platform”) tarafından işlenen kişisel verilere ilişkin olarak veri sahiplerini bilgilendirmek amacıyla hazırlanmıştır.",
  },
  { h: "1. Veri Sorumlusu" },
  {
    p: "Kişisel verileriniz, veri sorumlusu sıfatıyla Mystery Voice tarafından aşağıda açıklanan kapsamda işlenmektedir.",
  },
  { h: "2. İşlenen Kişisel Veriler" },
  {
    list: [
      "Kimlik ve iletişim verileri (ad, soyad, e-posta, telefon numarası).",
      "Denetim aramalarına ilişkin ses kayıtları ve transkriptler.",
      "Hesap ve kullanım verileri (oturum bilgileri, işlem kayıtları).",
    ],
  },
  { h: "3. İşleme Amaçları" },
  {
    p: "Kişisel verileriniz; hizmetin sunulması, satış ekiplerinin performansının denetlenmesi ve puanlanması, güvenliğin sağlanması ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenir.",
  },
  { h: "4. Hukuki Sebepler" },
  {
    p: "Veriler, KVKK madde 5 ve 6’da öngörülen; sözleşmenin ifası, hukuki yükümlülük, meşru menfaat ve gerektiğinde açık rıza hukuki sebeplerine dayanılarak işlenir.",
  },
  { h: "5. Verilerin Aktarılması" },
  {
    p: "Kişisel verileriniz, hizmetin sunulması için kullanılan altyapı sağlayıcılarına (barındırma, ses işleme) ve yasal olarak yetkili kamu kurumlarına, mevzuata uygun biçimde aktarılabilir.",
  },
  { h: "6. Veri Sahibinin Hakları" },
  {
    p: "KVKK madde 11 uyarınca; verilerinize erişme, düzeltilmesini veya silinmesini isteme, işlemeye itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Taleplerinizi destek@mysteryvoice.app adresine iletebilirsiniz.",
  },
  {
    p: "Not: Bu metin bilgilendirme amaçlı bir şablondur ve yürürlüğe girmeden önce hukuk danışmanınız tarafından gözden geçirilmelidir.",
  },
];

export default function KvkkPage() {
  return (
    <ContentShell eyebrow="Yasal" title="KVKK Aydınlatma Metni" updated="8 Temmuz 2026">
      <article className="content-article">
        <Prose blocks={blocks} />
      </article>
    </ContentShell>
  );
}
