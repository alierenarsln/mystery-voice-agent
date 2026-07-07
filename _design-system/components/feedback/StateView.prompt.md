**StateView** — centered placeholder for empty, error, and processing states (e.g. "Henüz arama yok", "Senaryo yok", "Audit işleniyor"). `tone="processing"` renders a spinner instead of the icon.

```jsx
<StateView tone="empty" icon={<Icon name="phone-off" size={26} />}
  title="Henüz arama yok"
  description="Bir senaryo çalıştırdığınızda sonuçlar burada görünecek."
  action={<Button variant="primary">Arama zamanla</Button>} />

<StateView tone="error" icon={<Icon name="triangle-alert" size={26} />} title="Veri yüklenemedi"
  action={<Button variant="outline">Yeniden dene</Button>} />

<StateView tone="processing" title="Audit işleniyor" description="Transkript puanlanıyor…" />
```
