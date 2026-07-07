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
