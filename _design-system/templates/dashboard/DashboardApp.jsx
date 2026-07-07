// Mystery Voice — consolidated dashboard app for templates (auto-assembled from ui_kits/dashboard).
// Self-contained: reads DS components from window.MysteryVoiceDesignSystem_7ed985 at render time.
// Exports on window.MVDashboard: Dashboard (full app), OverviewScreen, TargetsScreen,
// ScenariosScreen, CallDetailScreen, ScheduleScreen, Sidebar, Topbar.


/* ===== data.js ===== */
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


/* ===== AppShell.jsx ===== */
// Mystery Voice — AppShell (sidebar + topbar)

function Sidebar({ active, onNavigate }) {
  const { Icon } = window.MysteryVoiceDesignSystem_7ed985;
  const nav = [
    { key: 'overview',  label: 'Genel Bakış', icon: 'layout-dashboard' },
    { key: 'targets',   label: 'Numaralar & Hedefler', icon: 'users' },
    { key: 'scenarios', label: 'Senaryolar', icon: 'list-checks' },
    { key: 'schedule',  label: 'Zamanlama', icon: 'calendar-clock' },
  ];
  return (
    <aside style={{
      width: 'var(--sidebar-width)', flex: 'none', background: 'var(--surface-sidebar)',
      display: 'flex', flexDirection: 'column', padding: '18px 14px', gap: 6,
      borderRight: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px 18px' }}>
        <span style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-label="Mystery Voice">
            <path d="M3 8v8" /><path d="M6.5 4v16" /><path d="M10 7v10" /><path d="M12.5 12.5l3 3 6.5-8" />
          </svg>
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, color: '#fff', letterSpacing: '-0.01em' }}>
          Mystery<span style={{ color: 'var(--blue-500)' }}>Voice</span>
        </span>
      </div>
      {nav.map((n) => {
        const on = n.key === active;
        return (
          <button key={n.key} onClick={() => onNavigate && onNavigate(n.key)} style={{
            display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', border: 'none',
            borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left', width: '100%',
            fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: on ? 600 : 500,
            background: on ? 'var(--sidebar-active)' : 'transparent',
            color: on ? '#fff' : 'var(--sidebar-foreground)',
            transition: 'background var(--dur-fast), color var(--dur-fast)',
          }}
          onMouseEnter={(e) => { if (!on) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          onMouseLeave={(e) => { if (!on) e.currentTarget.style.background = 'transparent'; }}>
            <Icon name={n.icon} size={18} />
            {n.label}
          </button>
        );
      })}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ padding: '12px', borderRadius: 'var(--radius-lg)', background: 'rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: 12, color: 'var(--sidebar-foreground)', marginBottom: 4 }}>Kalan kredi</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 600, color: '#fff' }}>3.240 <span style={{ fontSize: 12, color: 'var(--sidebar-foreground)' }}>arama</span></div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, lang, onLang, dark, onDark, right }) {
  const { Icon, Button } = window.MysteryVoiceDesignSystem_7ed985;
  const [lg, setLg] = React.useState(lang || 'TR');
  const [dk, setDk] = React.useState(!!dark);
  const curLang = lang !== undefined ? lang : lg;
  const curDark = dark !== undefined ? dark : dk;
  const handleLang = (l) => { setLg(l); onLang && onLang(l); };
  const handleDark = () => { const v = !curDark; setDk(v); document.documentElement.classList.toggle('dark', v); onDark && onDark(); };
  return (
    <header style={{
      height: 'var(--topbar-height)', flex: 'none', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '0 24px', background: 'var(--surface-card)',
      borderBottom: '1px solid var(--border)',
    }}>
      <h1 style={{ font: 'var(--text-h2)', color: 'var(--foreground)', margin: 0 }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {right}
        <div style={{ display: 'flex', gap: 4, background: 'var(--muted)', padding: 3, borderRadius: 'var(--radius-md)' }}>
          {['TR', 'EN'].map((l) => (
            <button key={l} onClick={() => handleLang(l)} style={{
              padding: '5px 10px', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600,
              background: curLang === l ? 'var(--surface-card)' : 'transparent',
              color: curLang === l ? 'var(--foreground)' : 'var(--muted-foreground)',
              boxShadow: curLang === l ? 'var(--shadow-xs)' : 'none',
            }}>{l}</button>
          ))}
        </div>
        <button onClick={handleDark} aria-label="Tema" style={{
          width: 36, height: 36, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)',
          background: 'var(--surface-card)', color: 'var(--foreground)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name={curDark ? 'sun' : 'moon'} size={17} />
        </button>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--navy-700)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600 }}>QA</div>
      </div>
    </header>
  );
}

window.Sidebar = Sidebar;
window.Topbar = Topbar;


/* ===== OverviewScreen.jsx ===== */
// Mystery Voice — Overview screen

function ScoreTrend({ data }) {
  const w = 560, h = 180, pad = 8;
  const min = 40, max = 100;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / (max - min)) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${h - pad} L${pts[0][0].toFixed(1)} ${h - pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="180" preserveAspectRatio="none" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="mvGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={pad + g * (h - pad * 2)} y2={pad + g * (h - pad * 2)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />
      ))}
      <path d={area} fill="url(#mvGrad)" />
      <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.filter((_, i) => i === pts.length - 1).map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="4.5" fill="var(--primary)" stroke="var(--surface-card)" strokeWidth="2.5" />
      ))}
    </svg>
  );
}

function OverviewScreen({ onOpenCall, state = 'ready' }) {
  const { KpiCard, Card, Icon, Badge, Tabs, Button, StateView, Skeleton, SkeletonCard } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  if (state === 'loading') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} lines={2} />)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
          <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Skeleton variant="line" width="30%" /><Skeleton variant="block" height={180} />
          </div>
          <SkeletonCard lines={5} />
        </div>
      </div>
    );
  }
  if (state === 'empty') {
    return <Card><StateView tone="empty" icon={<Icon name="phone-off" size={26} />} title="Henüz arama yok" description="Bir senaryo çalıştırdığınızda skorlar ve trendler burada görünecek." action={<Button variant="primary" leadingIcon={<Icon name="calendar-clock" size={15} />}>Arama zamanla</Button>} /></Card>;
  }
  if (state === 'error') {
    return <Card><StateView tone="error" icon={<Icon name="triangle-alert" size={26} />} title="Veriler yüklenemedi" description="Gösterge paneli verilerine ulaşılamadı. Lütfen tekrar deneyin." action={<Button variant="outline" leadingIcon={<Icon name="refresh-cw" size={15} />}>Yeniden dene</Button>} /></Card>;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <Tabs variant="pill" defaultValue="30d" items={[{ value: '7d', label: '7 gün' }, { value: '30d', label: '30 gün' }, { value: '90d', label: '90 gün' }]} />
        <Button variant="outline" size="sm" leadingIcon={<Icon name="download" size={15} />}>Rapor indir</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {d.kpis.map((k) => (
          <KpiCard key={k.key} label={k.label} value={k.value} unit={k.unit} delta={k.delta} deltaDirection={k.dir || 'auto'} hint={k.hint} icon={<Icon name={k.icon} size={16} />} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
        <Card title="Skor trendi" description="Son 14 ölçüm · genel ortalama" action={<Badge tone="success" dot>+4 puan</Badge>}>
          <ScoreTrend data={d.trend} />
        </Card>
        <Card title="Senaryo kırılımı" description="Kritere göre ortalama skor">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
            {d.scenarioBars.map((s) => {
              return (
                <div key={s.name} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--text-caption)', color: 'var(--foreground)' }}>
                    <span>{s.name}</span><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted-foreground)' }}>{s.score}</span>
                  </div>
                  <div style={{ height: 7, borderRadius: 'var(--radius-full)', background: 'var(--muted)', overflow: 'hidden' }}>
                    <div style={{ width: `${s.score}%`, height: '100%', background: window.scoreFill(s.score), borderRadius: 'var(--radius-full)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card title="Son aramalar" description="En son puanlanan gizli müşteri aramaları"
        action={<Button variant="ghost" size="sm" trailingIcon={<Icon name="chevron-right" size={15} />}>Tümü</Button>}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {d.targets.slice(0, 4).map((t, i) => {
            const tone = t.status === 'pass' ? 'success' : t.status === 'review' ? 'warning' : 'danger';
            const label = t.status === 'pass' ? 'Geçti' : t.status === 'review' ? 'İnceleme' : 'Başarısız';
            const color = window.scoreText(t.score);
            return (
              <div key={t.id} onClick={onOpenCall} style={{
                display: 'grid', gridTemplateColumns: '1fr 160px 90px 80px 24px', alignItems: 'center', gap: 12,
                padding: '12px 8px', borderTop: i ? '1px solid var(--border)' : 'none', cursor: 'pointer', borderRadius: 6,
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--muted)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-foreground)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flex: 'none' }}>{t.name.split(' ').map(n => n[0]).join('')}</span>
                  <div><div style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>{t.name}</div><div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>{t.team}</div></div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted-foreground)' }}>{t.phone}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, color }}>{t.score}</span>
                <Badge tone={tone} dot>{label}</Badge>
                <Icon name="chevron-right" size={16} color="var(--muted-foreground)" />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

window.OverviewScreen = OverviewScreen;


/* ===== TargetsScreen.jsx ===== */
// Mystery Voice — Numbers & Targets table screen

function TrendIcon({ dir }) {
  const { Icon } = window.MysteryVoiceDesignSystem_7ed985;
  const map = { up: ['trending-up', 'var(--success)'], down: ['trending-down', 'var(--destructive)'], flat: ['minus', 'var(--muted-foreground)'] };
  const [n, c] = map[dir] || map.flat;
  return <Icon name={n} size={16} color={c} />;
}

function TargetsScreen({ state = 'ready' }) {
  const { Card, Icon, Badge, Button, Input, Checkbox, StateView, Skeleton } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  const [sel, setSel] = React.useState({});
  const toggle = (id) => setSel((s) => ({ ...s, [id]: !s[id] }));
  const selCount = Object.values(sel).filter(Boolean).length;

  if (state === 'loading') {
    return (
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Skeleton variant="circle" width={30} /><Skeleton variant="line" width="22%" /><Skeleton variant="line" width="18%" /><Skeleton variant="line" width="24%" /><Skeleton variant="line" width="10%" /></div>
        ))}
      </div>
    );
  }
  if (state === 'empty') {
    return <Card><StateView tone="empty" icon={<Icon name="users" size={26} />} title="Hedef eklenmemiş" description="Test etmek istediğiniz satış temsilcilerinin numaralarını ekleyin." action={<Button variant="primary" leadingIcon={<Icon name="plus" size={15} />}>Hedef ekle</Button>} /></Card>;
  }
  if (state === 'error') {
    return <Card><StateView tone="error" icon={<Icon name="triangle-alert" size={26} />} title="Liste yüklenemedi" description="Hedef listesine ulaşılamadı." action={<Button variant="outline" leadingIcon={<Icon name="refresh-cw" size={15} />}>Yeniden dene</Button>} /></Card>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ width: 300 }}>
          <Input placeholder="İsim veya numara ara" leadingIcon={<Icon name="search" size={16} />} />
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="outline" size="md" leadingIcon={<Icon name="filter" size={15} />}>Filtre</Button>
          <Button variant="primary" size="md" leadingIcon={<Icon name="plus" size={15} />}>Hedef ekle</Button>
        </div>
      </div>

      <Card padding={0}>
        {selCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', background: 'var(--accent)', borderBottom: '1px solid var(--border)' }}>
            <span style={{ font: 'var(--text-label)', color: 'var(--accent-foreground)' }}>{selCount} hedef seçildi</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="outline" size="sm" leadingIcon={<Icon name="calendar-clock" size={14} />}>Arama zamanla</Button>
              <Button variant="ghost" size="sm">Kaldır</Button>
            </div>
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '40px 1.4fr 1fr 1.1fr 80px 90px 110px 60px', alignItems: 'center', gap: 12, padding: '12px 18px', borderBottom: '1px solid var(--border)', font: 'var(--text-caption)', fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          <span></span><span>Hedef</span><span>Ekip</span><span>Numara</span><span>Arama</span><span>Skor</span><span>Durum</span><span>Trend</span>
        </div>
        {d.targets.map((t) => {
          const tone = t.status === 'pass' ? 'success' : t.status === 'review' ? 'warning' : 'danger';
          const label = t.status === 'pass' ? 'Geçti' : t.status === 'review' ? 'İnceleme' : 'Başarısız';
          const color = window.scoreText(t.score);
          return (
            <div key={t.id} style={{ display: 'grid', gridTemplateColumns: '40px 1.4fr 1fr 1.1fr 80px 90px 110px 60px', alignItems: 'center', gap: 12, padding: '12px 18px', borderBottom: '1px solid var(--border)' }}>
              <Checkbox checked={!!sel[t.id]} onChange={() => toggle(t.id)} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-foreground)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, flex: 'none' }}>{t.name.split(' ').map(n => n[0]).join('')}</span>
                <div><div style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>{t.name}</div><div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}>{t.id}</div></div>
              </div>
              <span style={{ font: 'var(--text-body)', color: 'var(--muted-foreground)' }}>{t.team}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--foreground)' }}>{t.phone}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--muted-foreground)' }}>{t.calls}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, color }}>{t.score}</span>
              <Badge tone={tone} dot>{label}</Badge>
              <TrendIcon dir={t.trend} />
            </div>
          );
        })}
      </Card>
    </div>
  );
}

window.TargetsScreen = TargetsScreen;


/* ===== ScenariosScreen.jsx ===== */
// Mystery Voice — Scenarios screen

function ScenariosScreen({ state = 'ready' }) {
  const { Card, Icon, Badge, Button, Switch, StateView, SkeletonCard } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  if (state === 'loading') {
    return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} lines={3} />)}</div>;
  }
  if (state === 'empty') {
    return <Card><StateView tone="empty" icon={<Icon name="list-checks" size={26} />} title="Senaryo yok" description="Gizli müşteri aramalarını puanlamak için ilk senaryonuzu oluşturun." action={<Button variant="primary" leadingIcon={<Icon name="plus" size={15} />}>Senaryo oluştur</Button>} /></Card>;
  }
  if (state === 'error') {
    return <Card><StateView tone="error" icon={<Icon name="triangle-alert" size={26} />} title="Senaryolar yüklenemedi" action={<Button variant="outline" leadingIcon={<Icon name="refresh-cw" size={15} />}>Yeniden dene</Button>} /></Card>;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ font: 'var(--text-body)', color: 'var(--muted-foreground)' }}>{d.scenarios.length} senaryo · gizli müşteri araması için puanlama şablonları</span>
        <Button variant="primary" leadingIcon={<Icon name="plus" size={15} />}>Senaryo oluştur</Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {d.scenarios.map((s) => {
          const color = s.avg >= 80 ? 'var(--score-high)' : s.avg >= 50 ? 'var(--score-mid)' : 'var(--score-low)';
          return (
            <div key={s.id} style={{ background: 'var(--surface-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'var(--accent)', color: 'var(--accent-foreground)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                    <Icon name="list-checks" size={20} />
                  </span>
                  <div>
                    <div style={{ font: 'var(--text-h3)', color: 'var(--foreground)' }}>{s.name}</div>
                    <div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}>{s.id} · {s.criteria} kriter</div>
                  </div>
                </div>
                <Badge tone={s.active ? 'success' : 'neutral'} dot>{s.active ? 'Aktif' : 'Pasif'}</Badge>
              </div>
              <p style={{ font: 'var(--text-body)', color: 'var(--muted-foreground)', margin: 0, lineHeight: 1.5 }}>{s.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div><div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>Hedef</div><div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 600, color: 'var(--foreground)' }}>{s.targets}</div></div>
                <div><div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>Ort. skor</div><div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 600, color }}>{s.avg}</div></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                <Switch label="Aktif" defaultChecked={s.active} size="sm" />
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button variant="outline" size="sm">Düzenle</Button>
                  <Button variant="primary" size="sm" leadingIcon={<Icon name="play" size={13} />}>Çalıştır</Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

window.ScenariosScreen = ScenariosScreen;


/* ===== CallDetailScreen.jsx ===== */
// Mystery Voice — Call Detail screen (score + waveform + transcript + audit panel)

function CriteriaRow({ c }) {
  const color = window.scoreText(c.score);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>{c.name}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>ağırlık %{c.weight}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, color }}>{c.score}</span>
        </span>
      </div>
      <div style={{ height: 6, borderRadius: 'var(--radius-full)', background: 'var(--muted)', overflow: 'hidden' }}>
        <div style={{ width: `${c.score}%`, height: '100%', background: window.scoreFill(c.score) }} />
      </div>
    </div>
  );
}

function CallDetailScreen({ onBack, state = 'ready' }) {
  const { Card, Icon, Badge, Button, ScoreCircle, WaveformPlayer, Transcript, Tabs, StateView } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  const [active, setActive] = React.useState(5);
  const backBar = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <Button variant="ghost" size="sm" onClick={onBack} leadingIcon={<Icon name="arrow-left" size={16} />}>Geri</Button>
    </div>
  );
  if (state === 'loading') {
    return <div>{backBar}<Card><StateView tone="processing" title="Audit işleniyor" description="Ses kaydı transkribe ediliyor ve kriterlere göre puanlanıyor…" /></Card></div>;
  }
  if (state === 'empty') {
    return <div>{backBar}<Card><StateView tone="empty" icon={<Icon name="file-audio" size={26} />} title="Arama bulunamadı" description="Bu kayıt silinmiş veya henüz işlenmemiş olabilir." /></Card></div>;
  }
  if (state === 'error') {
    return <div>{backBar}<Card><StateView tone="error" icon={<Icon name="triangle-alert" size={26} />} title="Kayıt yüklenemedi" description="Ses dosyasına veya transkripte ulaşılamadı." action={<Button variant="outline" leadingIcon={<Icon name="refresh-cw" size={15} />}>Yeniden dene</Button>} /></Card></div>;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button variant="ghost" size="sm" onClick={onBack} leadingIcon={<Icon name="arrow-left" size={16} />}>Geri</Button>
        <span style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}>#CALL-20481 · 06 Tem 2026, 14:22</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <Button variant="outline" size="sm" leadingIcon={<Icon name="flag" size={14} />}>İşaretle</Button>
          <Button variant="outline" size="sm" leadingIcon={<Icon name="download" size={14} />}>Dışa aktar</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, alignItems: 'start' }}>
        {/* Left: recording + transcript */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <WaveformPlayer duration={132} markers={[{ at: 45, label: 'Kaçırılan bilgi', color: 'var(--warning)' }, { at: 88, label: 'İyi kapanış', color: 'var(--success)' }]} onSeek={() => {}} />
          <Card title="Transkript" description="Renkler puanlanan anları gösterir"
            action={<Tabs variant="pill" defaultValue="all" items={[{ value: 'all', label: 'Tümü' }, { value: 'flags', label: 'İşaretler' }]} />}>
            <div style={{ maxHeight: 320, overflow: 'auto', margin: '0 -8px' }}>
              <Transcript lines={d.transcript} activeIndex={active} onLineClick={(i) => setActive(i)} />
            </div>
          </Card>
        </div>

        {/* Right: score + audit panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <ScoreCircle value={71} size={148} label={null} />
              <Badge tone="warning" dot>İnceleme gerekiyor</Badge>
              <div style={{ display: 'flex', gap: 20, width: '100%', justifyContent: 'center', paddingTop: 8, borderTop: '1px solid var(--border)', marginTop: 4 }}>
                <div style={{ textAlign: 'center' }}><div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>Senaryo</div><div style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>İtiraz karşılama</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>Temsilci</div><div style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>Deniz Aksoy</div></div>
              </div>
            </div>
          </Card>

          <Card title="Kriter puanları" description="Ağırlıklı katkı">
            <div style={{ marginTop: -4 }}>
              {d.criteria.map((c) => <CriteriaRow key={c.name} c={c} />)}
            </div>
          </Card>

          <Card title="Denetçi notu">
            <div style={{ display: 'flex', gap: 10, padding: '12px', background: 'var(--hl-flag)', borderRadius: 'var(--radius-md)' }}>
              <Icon name="flag" size={16} color="var(--warning)" />
              <span style={{ font: 'var(--text-body)', color: 'var(--foreground)', lineHeight: 1.5 }}>00:45 — Rakip fiyat itirazına yanıt verilemedi. İtiraz karşılama eğitimi önerilir.</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

window.CallDetailScreen = CallDetailScreen;


/* ===== ScheduleScreen.jsx ===== */
// Mystery Voice — Schedule screen

function ScheduleScreen({ state = 'ready' }) {
  const { Card, Icon, Badge, Button, StateView, Skeleton } = window.MysteryVoiceDesignSystem_7ed985;
  const d = window.MV_DATA;
  if (state === 'loading') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Skeleton variant="line" width="60%" /><Skeleton variant="block" height={70} /><Skeleton variant="block" height={70} />
          </div>
        ))}
      </div>
    );
  }
  if (state === 'empty') {
    return <Card><StateView tone="empty" icon={<Icon name="calendar-clock" size={26} />} title="Zamanlanmış arama yok" description="Bu hafta için planlanmış gizli müşteri araması bulunmuyor." action={<Button variant="primary" leadingIcon={<Icon name="plus" size={15} />}>Arama zamanla</Button>} /></Card>;
  }
  if (state === 'error') {
    return <Card><StateView tone="error" icon={<Icon name="triangle-alert" size={26} />} title="Takvim yüklenemedi" action={<Button variant="outline" leadingIcon={<Icon name="refresh-cw" size={15} />}>Yeniden dene</Button>} /></Card>;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Button variant="outline" size="icon" aria-label="Önceki"><Icon name="chevron-left" size={16} /></Button>
          <span style={{ font: 'var(--text-h3)', color: 'var(--foreground)' }}>07 – 11 Temmuz 2026</span>
          <Button variant="outline" size="icon" aria-label="Sonraki"><Icon name="chevron-right" size={16} /></Button>
        </div>
        <Button variant="primary" leadingIcon={<Icon name="plus" size={15} />}>Arama zamanla</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {d.schedule.map((col) => (
          <div key={col.date} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1, paddingBottom: 8, borderBottom: '2px solid var(--border)' }}>
              <span style={{ font: 'var(--text-caption)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{col.day}</span>
              <span style={{ font: 'var(--text-label)', color: 'var(--foreground)' }}>{col.date}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minHeight: 120 }}>
              {col.items.length === 0 && (
                <div style={{ border: '1.5px dashed var(--border)', borderRadius: 'var(--radius-md)', padding: '16px 10px', textAlign: 'center', font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>Boş</div>
              )}
              {col.items.map((it, i) => (
                <div key={i} style={{ background: 'var(--surface-card)', border: '1px solid var(--border)', borderLeft: '3px solid var(--primary)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xs)', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>{it.t}</span>
                  <span style={{ font: 'var(--text-label)', color: 'var(--foreground)', lineHeight: 1.3 }}>{it.s}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: 'var(--text-caption)', color: 'var(--muted-foreground)' }}>
                    <Icon name="users" size={12} /> {it.n} hedef
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.ScheduleScreen = ScheduleScreen;


/* ===== Dashboard (full interactive app) ===== */
function Dashboard() {
  const TITLES = { overview:'Genel Bakış', targets:'Numaralar & Hedefler', scenarios:'Senaryolar', schedule:'Zamanlama', call:'Arama Detayı' };
  const { Tabs } = window.MysteryVoiceDesignSystem_7ed985;
  const [view, setView] = React.useState('overview');
  const [demo, setDemo] = React.useState('ready');
  const navKey = view === 'call' ? 'overview' : view;
  const stateSwitch = React.createElement(Tabs, { variant:'pill', value:demo, onChange:setDemo, items:[
    { value:'ready', label:'Dolu' }, { value:'loading', label:'Yükleniyor' },
    { value:'empty', label:'Boş' }, { value:'error', label:'Hata' } ] });
  return (
    <div style={{ display:'flex', height:'100%', minHeight:640, overflow:'hidden', background:'var(--surface-page)' }}>
      <Sidebar active={navKey} onNavigate={setView} />
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <Topbar title={TITLES[view]} right={stateSwitch} />
        <main style={{ flex:1, overflow:'auto', padding:24 }}>
          <div style={{ maxWidth:1180, margin:'0 auto' }}>
            {view==='overview' && <OverviewScreen state={demo} onOpenCall={()=>setView('call')} />}
            {view==='targets' && <TargetsScreen state={demo} />}
            {view==='scenarios' && <ScenariosScreen state={demo} />}
            {view==='schedule' && <ScheduleScreen state={demo} />}
            {view==='call' && <CallDetailScreen state={demo} onBack={()=>setView('overview')} />}
          </div>
        </main>
      </div>
    </div>
  );
}
window.MVDashboard = { Dashboard, Sidebar, Topbar, OverviewScreen, TargetsScreen, ScenariosScreen, CallDetailScreen, ScheduleScreen };
