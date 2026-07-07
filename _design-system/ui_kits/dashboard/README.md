# Mystery Voice — Dashboard UI Kit

Interactive, high-fidelity recreation of the Mystery Voice audit dashboard. Composes the design-system primitives (`window.MysteryVoiceDesignSystem_*`) — it does not re-implement them.

## Run
Open `index.html`. Click through: Overview → any recent-call row opens **Call Detail**; sidebar switches screens; topbar toggles **TR/EN** and **light/dark**.

## Screens
- **OverviewScreen.jsx** — KPI row, score-trend area chart, scenario-criteria breakdown, recent calls list.
- **TargetsScreen.jsx** — Numbers & targets table with row selection + bulk "schedule call" bar.
- **ScenariosScreen.jsx** — scenario template cards (active toggle, avg score, run/edit).
- **CallDetailScreen.jsx** — signature audit view: ScoreCircle, WaveformPlayer, colored Transcript, weighted criteria panel, auditor note.
- **ScheduleScreen.jsx** — week grid of scheduled mystery-shopper calls.

## Structure
- `AppShell.jsx` — `Sidebar` + `Topbar`, exported to `window`.
- `data.js` — all mock data on `window.MV_DATA`.
- Each screen exports its component to `window`; `index.html` wires navigation.

Charts (score trend, criteria bars) are lightweight inline SVG/CSS — visual only, not a charting library.
