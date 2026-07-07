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
