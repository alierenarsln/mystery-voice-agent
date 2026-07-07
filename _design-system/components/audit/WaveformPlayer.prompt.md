**WaveformPlayer** — the call-recording scrubber on Call Detail: round play button, clickable waveform, mono timecode. Drives its own progress on play (no real audio needed for mocks). Add `markers` to flag moments on the timeline.

```jsx
<WaveformPlayer duration={132} markers={[{at: 45, label: 'İtiraz', color: 'var(--warning)'}]} onSeek={(s) => jumpTranscript(s)} />
```
