**ScoreCircle** — radial 0–100 gauge, the hero visual on Call Detail and score-summary cards. Ring color auto-bands by value: ≥80 green (high), ≥50 amber (mid), else red (low). Override with `color`.

```jsx
<ScoreCircle value={84} label="Genel skor" />
<ScoreCircle value={47} size={96} thickness={8} />
```
