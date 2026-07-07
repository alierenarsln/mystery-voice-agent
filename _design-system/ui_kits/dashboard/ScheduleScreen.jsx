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
