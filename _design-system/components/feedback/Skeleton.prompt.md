**Skeleton** — shimmer loading placeholder. `variant`: `line | block | circle`. Use `SkeletonCard` for a ready-made KPI/summary tile skeleton. Build a loading screen by composing several.

```jsx
{loading
  ? <SkeletonCard lines={2} />
  : <KpiCard label="Ortalama skor" value="82" />}

<Skeleton variant="circle" width={40} />
<Skeleton variant="line" width="60%" />
```
