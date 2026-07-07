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
