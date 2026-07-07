# DESIGN_PROMPT.md
Mystery Voice **pazarlama/landing** sitesi için Design ajanı prompt'u.
Kaynak esin: Hyperbound teardown (yapı/hareket/etkileşim kalıpları). Marka: Mystery Voice.
Kopyala-yapıştır hazır, tek parça. (Dashboard'a DOKUNMA — o mevcut `_design-system`'de kalır.)

---

```
GÖREV: Mystery Voice için pazarlama/landing sitesi tasarla ve kur. Bu bir SaaS:
şirketlerin kendi satış ekibini test etmek için otomatik AI "gizli müşteri"
telefon aramaları yapıp çağrıları puanlayan bir denetim platformu. Hedef kitle:
satış müdürleri + kalite/QA ekipleri. Landing statiktir (dashboard değil).

=== KAYNAK ESİN (yapı/hareket kalıbı — İÇERİK/GÖRSEL DEĞİL) ===
Hyperbound.ai'nin LAYOUT, HAREKET, ETKİLEŞİM ve BİLEŞEN desenlerini uygula.
Bölüm ritmi şu kalıpta olsun (her bölüm tek iş yapar):
UPPERCASE mono eyebrow → display başlık (bir kelime italik/vurgulu) → 1-2 cümle
destek → özellik pill'leri → CTA. Bölümler scroll ile fade+yukarı reveal.
YASAK: Hyperbound'un metnini, logosunu, illüstrasyonlarını, lime yeşilini,
serif fontunu, ürün ekran görüntülerini veya marka varlıklarını KOPYALAMA.
Yapı ve etkileşim fikri serbest; içerik/görsel/renk Mystery Voice'a ait olacak.

=== MARKA (Mystery Voice — MV design system'e sadık) ===
- Renk: navy #0B1E3F (taban/koyu bölümler) + electric blue #2563EB (TEK aksan:
  CTA, aktif state, link, focus) + slate nötr rampa (#F8FAFC…#0F172A). Statü:
  yeşil #15803D / amber #B45309 / kırmızı #DC2626 (skor bandı). Lime YOK.
- Font (self-host, Google CDN YOK — MV'de zaten @font-face kurulu):
  Inter (gövde/UI), Inter Tight (display başlık, -0.02em tracking),
  JetBrains Mono (eyebrow etiketleri + tüm sayı/skor/telefon). Hyperbound'un
  serif'i YERİNE Inter Tight display kullan — vurgu kelimeyi italik/renkli yap.
- Ton: "sakin, güven veren audit/kalite konsolu" (MV SKILL.md). Abartısız,
  operasyonel, sonuç-odaklı. Emoji yok, ünlem yok.
- Ürün anlatısı (gerçek): AI gizli müşteri satış ekibini test eder → arama
  otomatik puanlanır (transkript + ses kaydı) → müdür rapor + koçluk alır.

=== TASARIM TOKENLARI (teardown'dan ölçülü, MV değerlerine uyarlanmış) ===
- Container max-width 1200px; metin blokları 640-760px'e daralt.
- Bölüm dikey boşluk 80-96px; 4/8px spacing grid.
- Grid: özellik alanları 3 kolon; hero asimetrik 2 kolon (metin sol | görsel sağ).
- Radius: kartlar 12-16px, buton 8px, pill full. Border: 1px slate hairline.
- Gölge: yumuşak/geniş/düşük opasite — rgba(11,30,63,0.10) 12px 12px 40px 0px
  (navy tint, renkli değil). Hover'da hafif yükseliş.
- Motion: varsayılan 200-333ms ease; hover 150ms; giriş pop-in
  0.5s cubic-bezier(0.22,1,0.36,1). prefers-reduced-motion'da tüm animasyonları
  kapat (statik göster). Hyperbound orbit'i yerine MV'ye özgü: hero'da ses
  dalgası (waveform) animasyonu + skor sayacı (0→92) sayı animasyonu.

=== SAYFA & BÖLÜMLER (teslimat) ===
1. NAV (sticky, şeffaf→beyaz): MV logo (sol), menü (Ürün, Nasıl çalışır,
   Fiyatlandırma, SSS), sağda "Giriş" + primary mavi pill "Demo İste".
2. HERO (asimetrik 2 kolon): mono eyebrow ("AI GİZLİ MÜŞTERİ"), Inter Tight
   display başlık — vurgu kelimesi mavi/italik (ör. "Satış ekibinizi *gerçek*
   aramalarla test edin"), 1-2 cümle destek, çift CTA (primary "Demo İste" +
   ghost "Nasıl çalışır?"). Sağda MV waveform+skor animasyonlu bir "arama audit"
   kart görseli (statik veri, tasarımsal). Altında küçük güven satırı
   (KVKK uyumlu, kayıtlı arama, çok markalı).
3. LOGO/MARKA ŞERİDİ: "Şu markalarda kullanılıyor" — scktr, globalctn, getctn,
   itrdubai, verimore için sade tekstil/wordmark placeholder (marquee, çift sıra).
4. NASIL ÇALIŞIR (3 adım grid): (1) AI arar & satışçıyı test eder →
   (2) çağrı transkript + ses kaydıyla puanlanır → (3) rapor + koçluk. Her
   adım: mono numara + Inter Tight alt başlık + gövde + küçük line ikon.
5. ÖZELLİK BLOKLARI (3 adet, alternan hizalı): eyebrow → başlık → gövde →
   özellik pill'leri → görsel. Örnekler: "Gerçekçi gizli müşteri senaryoları"
   (TR/EN, itiraz yönetimi), "Otomatik puanlama & audit" (rubric, red flags),
   "Zamanlama & çok markalı" (ayda 2-3 rastgele arama).
6. SKOR/KANIT bandı: büyük mono metrikler (ör. "6 kriter", "TR+EN", "ayda 2-3
   arama") — Hyperbound'un metrik-kartı kalıbı, MV verisiyle.
7. GÜVENLİK/UYUM: KVKK/GDPR, ses kaydı gizliliği, dönüşümlü caller ID rozet satırı.
8. SSS accordion (5-6 soru).
9. KAPANIŞ CTA bandı (navy zemin): Inter Tight başlık + primary CTA "Demo İste".
10. FOOTER mega: Ürün / Şirket / Yasal / Kaynaklar sütunları + sosyal.

=== BİLEŞENLER (üret) ===
Nav (mega opsiyonel), Button (primary mavi / secondary beyaz-outline / ghost-ok),
Pill/Badge, FeatureBlock (eyebrow+başlık+gövde+pill+görsel), StepCard,
MetricCard (mono sayı), LogoMarquee (çift sıra), Accordion (SSS), CtaBand,
Footer. Hero için WaveformHero + ScoreCounter animasyon bileşeni.

=== ANİMASYONLAR (liste) ===
- Scroll reveal (fade + 16px yukarı, 0.333s ease, stagger).
- Hero waveform sürekli hafif dalga (reduced-motion'da statik).
- Skor sayacı 0→hedef (bir kez, viewport'a girince).
- Buton hover 150ms bg koyulaşma + gölge; pill hover tint.
- Logo marquee sonsuz yatay (reduced-motion'da durur).
- Accordion aç/kapa 200ms.

=== TEKNİK HEDEF ===
- Next.js 14 App Router + Tailwind. MV design tokenlarını app/globals.css'ten
  kullan (renk/tipografi/gölge zaten tanımlı). Yeni token uydurma.
- Fontlar self-host: next/font/local (Inter, Inter Tight, JetBrains Mono).
- Animasyon: mümkünse saf CSS + IntersectionObserver; karmaşık orkestrasyon
  gerekirse Framer Motion (hafif). prefers-reduced-motion tam destek.
- Bileşenler MV components/ dizinine; landing app/(marketing)/ altına
  (dashboard route'larından ayrı). Dashboard'a DOKUNMA.
- Dosya yolları: app/(marketing)/page.tsx (landing), app/(marketing)/layout.tsx,
  components/marketing/*.tsx, app/globals.css (mevcut tokenlar).

=== KALİTE BARI ===
- WCAG AA kontrast (mavi #2563EB üstü beyaz metin ok; küçük skor metni AA tonu).
- LCP < 2.5s: self-host font, görselleri next/image + webp/avif, hero video yok.
- Responsive (mobil-first breakpoint'ler), koyu/açık tema (MV tokenları).
- Statik landing — ready/empty durum gerekmez.

=== TESLİM ADIMLARI ===
1. Bölümleri yukarıdaki sırayla kur, MV tokenlarına ve tonuna sadık kal.
2. Tüm animasyonlarda reduced-motion fallback ekle.
3. `npm run build` YEŞİL olduğunu doğrula, Lighthouse a11y + LCP kontrol et.
4. Anlamlı commit'ler at (bölüm bölüm).
```
