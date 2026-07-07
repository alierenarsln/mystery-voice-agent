**KpiCard** — headline metric tile for the Overview KPI row. Green up-arrow / red down-arrow derived from a numeric `delta`.

```jsx
<KpiCard label="Ortalama skor" value="82" unit="/100" delta={4} hint="vs. geçen ay" icon={<Icon name="gauge" size={16} />} />
<KpiCard label="Başarısız arama" value="17" delta={-3} deltaDirection="down" />
```
