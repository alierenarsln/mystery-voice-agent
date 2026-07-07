**Toast** — transient notification bar (e.g. "Arama zamanlandı", "Rapor dışa aktarıldı"). Tones: `info | success | warning | danger`. Render in a fixed-position stack you manage.

```jsx
<Toast tone="success" title="Arama zamanlandı" description="12 hedef için yarın 09:00." onClose={dismiss} />
```
