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
