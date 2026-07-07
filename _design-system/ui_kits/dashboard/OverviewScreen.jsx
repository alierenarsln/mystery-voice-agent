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
