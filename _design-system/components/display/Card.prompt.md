**Card** — the primary content surface: white (or navy-800 in dark), 1px border, soft `--radius-lg` corners, light `--shadow-sm`. Optional `title`/`description`/`action` header and `footer`.

```jsx
<Card title="Skor trendi" description="Son 30 gün" action={<Button variant="ghost" size="sm">Detay</Button>}>
  {/* chart */}
</Card>
```

Set `interactive` for hover elevation when the whole card is clickable.
