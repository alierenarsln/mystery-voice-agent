**Tabs** — horizontal navigation. `underline` for in-page section switching, `pill` for compact segmented controls (e.g. date-range toggles). Optional `badge` shows counts.

```jsx
<Tabs variant="underline" defaultValue="overview" onChange={setView} items={[
  { value:'overview', label:'Genel Bakış' },
  { value:'calls', label:'Aramalar', badge: 128 },
]} />
```
