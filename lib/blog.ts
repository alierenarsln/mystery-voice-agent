import type { Block } from "@/components/marketing/content-shell";
import type { PostArtKind } from "@/components/marketing/post-art";

export interface BlogPost {
  slug: string;
  tag: string;
  read: string;
  date: string; // gösterim için sabit metin (Date.now yok, SSR-güvenli)
  title: string;
  excerpt: string;
  art: PostArtKind;
  blocks: Block[];
}

export const POSTS: BlogPost[] = [
  {
    slug: "gizli-musteri-aramasi-nasil-kurgulanir",
    tag: "Rehber",
    read: "6 dk",
    date: "8 Temmuz 2026",
    title: "Gizli müşteri araması nasıl kurgulanır?",
    excerpt:
      "Etkili bir gizli müşteri senaryosunun anatomisi: persona, hedef, açılış cümlesi ve itiraz setini adım adım kurun.",
    art: "scenario",
    blocks: [
      {
        p: "İyi bir gizli müşteri araması şansa bırakılmaz; kurgulanır. Amacı net olmayan bir çağrı, ekibin gerçek performansı hakkında da net bir şey söylemez. Bu yazıda, tekrarlanabilir ve adil sonuç veren bir senaryonun dört temel bileşenini ele alıyoruz.",
      },
      { h: "1. Persona: kimi canlandırıyoruz?" },
      {
        p: "Persona, aramayı yapan yapay zekânın kimliğidir. Ne kadar somut olursa görüşme o kadar gerçekçi olur. Sektör, ihtiyaç aciliyeti, bütçe hassasiyeti ve teknik bilgi seviyesini tanımlayın. Örneğin “ilk kez ithalat yapan, teslim süresine duyarlı küçük işletme sahibi”, “fiyat soran biri” tanımından çok daha kullanışlıdır.",
      },
      { h: "2. Hedef: bu çağrı neyi ölçüyor?" },
      {
        p: "Her aramanın tek bir birincil hedefi olmalı: karşılama kalitesi mi, itiraz yönetimi mi, yoksa kapanış disiplini mi? Tek çağrıda her şeyi ölçmeye çalışmak, hiçbirini net ölçememekle sonuçlanır. Hedefi netleştirin; rubric ağırlıklarını da bu hedefe göre kaydırın.",
      },
      { h: "3. Açılış cümlesi: ilk 10 saniye" },
      {
        p: "Temsilcinin tepkisini en çok açılış belirler. Doğal, kısa ve gerçek bir talep içeren bir açılış cümlesi yazın. “Merhaba, X hakkında bilgi almak istiyordum” gibi sade bir giriş, temsilcinin ihtiyaç analizine ne kadar hızlı geçtiğini görmenizi sağlar.",
      },
      { h: "4. İtiraz seti: baskı altında ne oluyor?" },
      {
        p: "Gerçek satış, itirazla başlar. Fiyat, rakip, güven ve zamanlama itirazlarından oluşan 3-4 maddelik bir set hazırlayın. AI bunları görüşmenin doğal akışında devreye sokar; siz de temsilcinin savunmaya mı geçtiğini yoksa değer mi anlattığını görürsünüz.",
      },
      { h: "Özet" },
      {
        list: [
          "Persona’yı somutlaştırın — belirsiz kimlik, belirsiz sonuç verir.",
          "Tek bir birincil hedef seçin ve rubric’i ona göre ağırlıklandırın.",
          "Açılışı sade tutun; ilk 10 saniye en çok bilgiyi taşır.",
          "İtiraz setini önceden yazın; baskı anı en değerli veridir.",
        ],
      },
    ],
  },
  {
    slug: "satis-cagrisini-puanlayan-6-kriter",
    tag: "Kalite",
    read: "4 dk",
    date: "8 Temmuz 2026",
    title: "Satış çağrısını puanlayan 6 kriter",
    excerpt:
      "Karşılamadan kapanışa kadar hangi kriterler ölçülmeli, ağırlıklar nasıl belirlenir ve red flag nedir?",
    art: "scoring",
    blocks: [
      {
        p: "Tutarlı bir denetim, tutarlı bir rubric ister. Mystery Voice, her aramayı altı temel kriter üzerinden puanlar. Ağırlıklar denetim hedefinize göre değişir, ama kriterlerin kendisi satış görüşmesinin doğal akışını izler.",
      },
      { h: "Altı kriter" },
      {
        list: [
          "Karşılama & kimlik: temsilci kendini ve firmayı net tanıttı mı, ton profesyonel miydi?",
          "İhtiyaç analizi: doğru soruları sordu mu, yoksa doğrudan sunuma mı geçti?",
          "Ürün bilgisi: sorulara doğru ve güvenli yanıt verdi mi?",
          "İtiraz yönetimi: baskı altında değer mi anlattı, savunmaya mı geçti?",
          "Kapanış & takip: bir sonraki adımı netleştirdi mi?",
          "Ton & profesyonellik: görüşme boyunca tutarlı ve saygılı mıydı?",
        ],
      },
      { h: "Ağırlıklar nasıl belirlenir?" },
      {
        p: "Ağırlıklar, o denetim turunun amacını yansıtmalı. Yeni ekip üyelerini ölçüyorsanız karşılama ve ürün bilgisi öne çıkar; deneyimli ekipte itiraz yönetimi ve kapanış ağırlık kazanır. Toplam her zaman 100 olacak şekilde dağıtın; böylece skorlar turlar arasında karşılaştırılabilir kalır.",
      },
      { h: "Red flag nedir?" },
      {
        p: "Red flag, genel skordan bağımsız olarak işaretlenen kritik ihlallerdir: yanlış bilgi vermek, müşteriyi yanıltmak, kaba ton veya mevzuata aykırı bir vaat. Bir çağrı yüksek puan alsa bile, bir red flag varsa yönetici bunu ayrıca görür. Puan ortalaması bu tür olayları gizleyebilir; red flag gizlemez.",
      },
    ],
  },
  {
    slug: "cok-markali-ekiplerde-denetimi-olceklemek",
    tag: "Vaka",
    read: "5 dk",
    date: "8 Temmuz 2026",
    title: "Çok markalı ekiplerde denetimi ölçeklemek",
    excerpt:
      "Tek panelden birden fazla marka ve ekibi yönetirken tutarlı, tekrarlanabilir skorları nasıl korursunuz?",
    art: "scale",
    blocks: [
      {
        p: "Tek bir ekip denetlemek kolaydır; sorun ölçeklendiğinde başlar. Farklı markalar, farklı diller ve farklı satış hunileriyle çalışan ekipleri tek panelden denetlerken en büyük risk tutarsızlıktır: aynı davranış bir markada geçer, diğerinde kalır.",
      },
      { h: "Ortak rubric, markaya özel ağırlık" },
      {
        p: "Çözüm, kriter setini ortak tutup ağırlıkları markaya göre ayarlamaktır. Böylece “iyi bir çağrı”nın tanımı sabit kalır, ama her markanın önceliği yansıtılır. Skorlar hem marka içinde hem markalar arasında anlamlı biçimde karşılaştırılabilir.",
      },
      { h: "Dönüşümlü caller ID ve rastgele zamanlama" },
      {
        p: "Ölçek büyüdükçe aramaların öngörülebilir hale gelmesi riski artar. Dönüşümlü numaralar ve ay içine yayılmış rastgele zamanlama, ekiplerin “denetim günü” refleksi geliştirmesini engeller; ölçtüğünüz şey gerçek performans olarak kalır.",
      },
      { h: "Tek panelde raporlama" },
      {
        p: "Her marka için ayrı ayrı rapor toplamak yerine, tüm skorları tek panelde trend olarak izleyin. Düşen bir kriter, hangi markada ve hangi ekipte ortaya çıktığını hemen gösterir; koçluk da böylece doğru yere gider.",
      },
      { h: "Özet" },
      {
        list: [
          "Kriterleri ortak tutun, ağırlığı markaya göre kaydırın.",
          "Dönüşümlü caller ID + rastgele zamanlama ile öngörülemezliği koruyun.",
          "Tek panelde trend izleyin; koçluğu veriye dayandırın.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
