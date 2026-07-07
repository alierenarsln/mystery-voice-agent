**Transcript** — speaker-attributed call transcript for Call Detail. Rep lines tint brand-blue, AI mystery-shopper lines neutral. Sentiment highlights (`positive` green, `negative` red, `flag` amber) mark scored moments. Click a line to seek the waveform (`activeIndex` highlights the playing line).

```jsx
<Transcript activeIndex={cur} onLineClick={(i,l)=>seek(l.at)} lines={[
  { role:'shopper', at:0,  text:'Merhaba, fiyat almak istiyorum.' },
  { role:'agent',   at:6,  text:'Tabii, hemen yardımcı olayım.', sentiment:'positive' },
  { role:'agent',   at:41, text:'O bilgiyi veremem.', sentiment:'flag' },
]} />
```
