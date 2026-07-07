// Mystery Voice — mock data for the dashboard UI kit

// Score → colors. Fills/rings use vivid bands; small text uses AA-safe dark tones.
window.scoreFill = (s) => s >= 80 ? 'var(--score-high)' : s >= 50 ? 'var(--score-mid)' : 'var(--score-low)';
window.scoreText = (s) => s >= 80 ? 'var(--score-high-text)' : s >= 50 ? 'var(--score-mid-text)' : 'var(--score-low-text)';

window.MV_DATA = {
  kpis: [
    { key: 'score',  label: 'Ortalama skor',    value: '82', unit: '/100', delta: 4,   hint: 'vs. geçen ay', icon: 'gauge' },
    { key: 'calls',  label: 'Tamamlanan arama', value: '1.284', delta: 128,             hint: 'bu ay',        icon: 'phone-call' },
    { key: 'fail',   label: 'Başarısız arama',  value: '17',  delta: -3, dir: 'down',   hint: 'bu ay',        icon: 'phone-off' },
    { key: 'dur',    label: 'Ort. arama süresi',value: '3:42', unit: 'dk',               hint: 'medyan',       icon: 'clock' },
  ],
  trend: [64, 66, 63, 70, 72, 69, 74, 77, 75, 79, 81, 80, 82, 84],
  scenarioBars: [
    { name: 'Karşılama', score: 88 },
    { name: 'İhtiyaç analizi', score: 74 },
    { name: 'İtiraz karşılama', score: 61 },
    { name: 'Kapanış', score: 69 },
    { name: 'Uyum / mevzuat', score: 91 },
  ],
  targets: [
    { id: 'T-2041', name: 'Deniz Aksoy',   team: 'Kurumsal Satış', phone: '+90 532 118 44 20', calls: 24, score: 88, status: 'pass', trend: 'up' },
    { id: 'T-2042', name: 'Mert Çelik',    team: 'Kurumsal Satış', phone: '+90 533 902 71 05', calls: 21, score: 63, status: 'review', trend: 'up' },
    { id: 'T-2043', name: 'Elif Yıldız',   team: 'KOBİ',           phone: '+90 505 447 19 88', calls: 30, score: 47, status: 'fail', trend: 'down' },
    { id: 'T-2044', name: 'Baran Koç',     team: 'KOBİ',           phone: '+90 542 331 60 12', calls: 18, score: 76, status: 'pass', trend: 'flat' },
    { id: 'T-2045', name: 'Selin Arı',     team: 'Perakende',      phone: '+90 536 220 08 47', calls: 27, score: 91, status: 'pass', trend: 'up' },
    { id: 'T-2046', name: 'Kaan Demir',    team: 'Perakende',      phone: '+90 530 715 33 29', calls: 15, score: 58, status: 'review', trend: 'down' },
  ],
  scenarios: [
    { id: 'S-01', name: 'Karşılama testi',       desc: 'Temsilcinin açılış ve kimlik doğrulama akışını ölçer.', targets: 12, avg: 88, active: true,  criteria: 6 },
    { id: 'S-02', name: 'İtiraz karşılama',      desc: 'Fiyat ve rakip itirazlarına verilen yanıtları puanlar.', targets: 9,  avg: 61, active: true,  criteria: 8 },
    { id: 'S-03', name: 'Uyum & mevzuat',        desc: 'KVKK ve zorunlu bilgilendirme kontrol listesi.',        targets: 20, avg: 91, active: true,  criteria: 5 },
    { id: 'S-04', name: 'Kapanış & takip',       desc: 'Satış kapanışı ve takip randevusu alma.',               targets: 7,  avg: 69, active: false, criteria: 7 },
  ],
  transcript: [
    { role: 'shopper', at: 0,   text: 'Merhaba, kurumsal paket için fiyat bilgisi almak istiyorum.' },
    { role: 'agent',   at: 5,   speaker: 'Deniz A.', text: 'Merhaba, ben Deniz. Memnuniyetle yardımcı olurum, kaç kullanıcı düşünüyorsunuz?', sentiment: 'positive' },
    { role: 'shopper', at: 13,  text: 'Yaklaşık 50 kişilik bir ekip.' },
    { role: 'agent',   at: 18,  speaker: 'Deniz A.', text: 'Harika, 50 kullanıcı için ölçeklenen bir planımız var. Önce ihtiyaçlarınızı netleştirelim mi?', sentiment: 'positive' },
    { role: 'shopper', at: 31,  text: 'Rakibiniz daha ucuz teklif verdi, neden sizi seçelim?' },
    { role: 'agent',   at: 45,  speaker: 'Deniz A.', text: 'O konuda net bir bilgim yok, sonra dönerim.', sentiment: 'flag' },
    { role: 'shopper', at: 58,  text: 'Peki sözleşme süresi ne kadar?' },
    { role: 'agent',   at: 88,  speaker: 'Deniz A.', text: 'Standart 12 ay ama esnetebiliriz, isterseniz demo planlayalım.', sentiment: 'positive' },
  ],
  criteria: [
    { name: 'Kimlik & açılış',     weight: 15, score: 95 },
    { name: 'İhtiyaç analizi',      weight: 20, score: 78 },
    { name: 'İtiraz karşılama',     weight: 25, score: 42 },
    { name: 'Ürün bilgisi',         weight: 20, score: 88 },
    { name: 'Kapanış & takip',      weight: 20, score: 81 },
  ],
  schedule: [
    { day: 'Pzt', date: '07 Tem', items: [{ t: '09:00', s: 'Karşılama testi', n: 12 }, { t: '14:30', s: 'Uyum & mevzuat', n: 20 }] },
    { day: 'Sal', date: '08 Tem', items: [{ t: '10:00', s: 'İtiraz karşılama', n: 9 }] },
    { day: 'Çar', date: '09 Tem', items: [] },
    { day: 'Per', date: '10 Tem', items: [{ t: '09:30', s: 'Karşılama testi', n: 12 }, { t: '11:00', s: 'Kapanış & takip', n: 7 }, { t: '16:00', s: 'Uyum & mevzuat', n: 20 }] },
    { day: 'Cum', date: '11 Tem', items: [{ t: '13:00', s: 'İtiraz karşılama', n: 9 }] },
  ],
};
