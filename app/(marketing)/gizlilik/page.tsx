import type { Metadata } from "next";
import { ContentShell, Prose, type Block } from "@/components/marketing/content-shell";

export const metadata: Metadata = {
  title: "Gizlilik Politikası · Mystery Voice",
  description: "Mystery Voice gizlilik politikası — verilerinizi nasıl topluyor, kullanıyor ve koruyoruz.",
};

const blocks: Block[] = [
  {
    p: "Bu Gizlilik Politikası, Mystery Voice’u kullanırken verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar. Gizliliğinize saygı duyuyor ve verilerinizi yalnızca hizmeti sunmak için gerekli olduğu ölçüde işliyoruz.",
  },
  { h: "Topladığımız veriler" },
  {
    list: [
      "Hesap verileri: ad, e-posta ve oturum bilgileri.",
      "Denetim verileri: aramalara ait ses kayıtları ve transkriptler.",
      "Kullanım verileri: platform üzerindeki işlem kayıtları ve teknik günlükler.",
    ],
  },
  { h: "Verileri nasıl kullanıyoruz?" },
  {
    p: "Verileri; hizmeti sunmak, aramaları puanlamak, güvenliği sağlamak ve platformu iyileştirmek için kullanırız. Verilerinizi reklam amacıyla üçüncü taraflara satmayız.",
  },
  { h: "Saklama ve güvenlik" },
  {
    p: "Ses kayıtları ve transkriptler şifreli olarak saklanır. Erişim rol bazlıdır ve yalnızca yetkili kullanıcılarla sınırlıdır. Verileri, işleme amacının gerektirdiği ve yasal olarak zorunlu olan süre boyunca saklarız.",
  },
  { h: "Çerezler" },
  {
    p: "Oturum yönetimi ve temel işlevsellik için gerekli çerezleri kullanırız. Analitik çerezler yalnızca rızanızla etkinleştirilir.",
  },
  { h: "Haklarınız" },
  {
    p: "Verilerinize erişme, düzeltme ve silme talebinde bulunabilirsiniz. Talepleriniz için destek@mysteryvoice.app adresine yazabilirsiniz.",
  },
  {
    p: "Not: Bu metin bilgilendirme amaçlı bir şablondur ve yürürlüğe girmeden önce hukuk danışmanınız tarafından gözden geçirilmelidir.",
  },
];

export default function PrivacyPage() {
  return (
    <ContentShell eyebrow="Yasal" title="Gizlilik Politikası" updated="8 Temmuz 2026">
      <article className="content-article">
        <Prose blocks={blocks} />
      </article>
    </ContentShell>
  );
}
