# Mystery Voice — Design System

**Mystery Voice** is a B2B SaaS audit platform. Companies run automated AI phone calls ("mystery shopper" calls) against their own sales reps, then score and report on each call from the **transcript + audio recording**. Users are **sales managers and quality/QA teams**; the product is a web dashboard.

Tone is **professional, trustworthy, audit/quality-grade**. Turkish-first (TR) with English (EN) support. Target **WCAG AA**.

## Sources
No codebase, Figma, or logo was provided. This system was built from a written brief:
- Palette: navy `#0B1E3F` base + electric blue `#2563EB` accent + neutral slate grays.
- Font: **Inter** (UI/body), plus Inter Tight (display) and JetBrains Mono (tabular data).
- Component language: **shadcn/ui + Tailwind** conventions — soft radii, light layered shadows, light & dark themes.
- Core screens: Overview (KPI + score trend), Numbers/Targets table, Scenarios, Call Detail (score circle + waveform player + colored transcript + audit panel), Scheduling.

> **Substitutions & assumptions (please confirm):** Inter/Inter Tight/JetBrains Mono are loaded from **Google Fonts** (no font binaries supplied). Icons use **Lucide** via CDN (the same family shadcn/ui ships). **No logo was provided** — the wordmark is a type-only lockup with a generic mic glyph as a placeholder mark; replace with the real mark when available.

---

## Content fundamentals
- **Language:** Turkish first. UI copy is in TR (e.g. "Aramayı başlat", "Genel Bakış", "Başarısız arama"); EN is a parallel locale.
- **Voice:** direct, calm, operational. Speaks to a professional auditor — no hype, no exclamation marks, no emoji.
- **Address:** neutral/imperative for actions ("Rapor indir", "Arama zamanla", "Senaryo oluştur"). Avoids "siz/biz" chattiness; instructs rather than converses.
- **Casing:** Sentence case for body and descriptions. Section/nav labels use Title Case in TR convention ("Numaralar & Hedefler"). Uppercase is reserved for small eyebrow/table-header labels with `--ls-caps` tracking.
- **Numbers:** always monospace (JetBrains Mono) — scores, timecodes (`03:42`), phone numbers, IDs (`#CALL-20481`, `T-2041`). Turkish thousands use a dot (`1.284`).
- **Status words:** a fixed vocabulary — Geçti (pass), İnceleme / İnceleme gerekiyor (review), Başarısız (fail), Aktif/Pasif, Yeni, Taslak.
- **Vibe:** a serious QA console. Copy states facts and next actions ("Rakip fiyat itirazına yanıt verilemedi. İtiraz karşılama eğitimi önerilir.") rather than selling.

## Visual foundations
- **Color:** Navy `#0B1E3F` anchors the brand (sidebar, dark theme, wordmark, tooltips). Electric blue `#2563EB` is the single action/accent color — used sparingly for primary buttons, active states, links, focus rings. Everything else is a slate-gray neutral ramp. Status is a strict 3-color system: green (success/pass), amber (warning/review), red (danger/fail), reused as the **score bands** (≥80 / 50–79 / <50).
- **Type:** Inter for all UI. Inter Tight for display headings and hero numbers (`-0.02em` tracking). JetBrains Mono for every piece of tabular/quantitative data. Dashboard-dense scale — 14px body default, headings 18–28px, KPI numbers 30px.
- **Backgrounds:** flat and quiet. Light theme = `--gray-50` page with white cards; dark theme = deep navy `#081733` page with `--navy-800` cards. **No gradients** except one subtle chart area-fill under the score-trend line. No photography, no illustration, no texture/pattern.
- **Corners:** soft. Cards `12px` (`--radius-lg`), inputs/buttons `8px`, pills/badges fully rounded. Nothing sharp, nothing pill-shaped except badges and toggles.
- **Cards:** white (or navy-800) surface, `1px` `--border` hairline, `--shadow-sm` (a light two-layer shadow). Hover raises to `--shadow-md` only when the whole card is interactive. No colored left-border accents (a common anti-pattern) — the only exception is the schedule-item card, which uses a 3px blue left rule as an intentional calendar affordance.
- **Shadows:** light and layered — `xs` (buttons), `sm` (cards, default), `md` (hover), `lg` (dialogs/toasts/overlays). Focus is a 3px 35%-opacity blue ring (`--shadow-focus`).
- **Motion:** understated. 120–280ms, `cubic-bezier(0.4,0,0.2,1)` standard / `(0.16,1,0.3,1)` for pop-ins. Dialogs fade + pop-in; score ring animates its stroke; buttons transition background only. No bounces, no infinite loops, no parallax.
- **Hover / press:** hover = subtle background tint (`rgba` overlay on sidebar, `--muted` on rows) or shadow lift; primary buttons darken slightly. No scale-down on press. Everything keyboard-focusable shows the blue ring.
- **Transparency / blur:** minimal — the dialog overlay is `rgba(11,30,63,0.45)` with a 2px backdrop blur; sidebar active/hover states use low-opacity white overlays. Otherwise surfaces are opaque.
- **Layout:** fixed 248px navy sidebar + 60px topbar; scrolling content area capped at ~1180px. 4px spacing grid throughout.
- **Imagery vibe:** none supplied; the aesthetic is cool, neutral, screen-native. Avatars are initials on a light-blue chip.

## Iconography
- **Set:** [Lucide](https://lucide.dev) — the icon family shadcn/ui ships with — loaded via CDN (`https://unpkg.com/lucide@latest`). This is a **substitution** (no icons were provided); it matches the shadcn direction the brief asked for.
- **Wrapper:** the `Icon` component reads `window.lucide.icons` and renders an inline `<svg>` (survives React re-renders). Names accept PascalCase or kebab-case.
- **Style:** outline, 2px stroke, round caps/joins, 24px grid; rendered 12–22px in-product. Tints via `currentColor`, so icons inherit text color; brand-blue for accents.
- **Common glyphs:** phone / phone-call / phone-off, gauge, shield-check, audio-lines, list-checks, calendar-clock, users, flag, play, clock, trending-up/down, file-text.
- **Emoji:** never used. **Unicode as icons:** not used. All iconography is Lucide SVG.

---

## Components
Reusable primitives (namespace `window.MysteryVoiceDesignSystem_<hash>`):
- **Forms** (`components/forms/`): `Button`, `Input`, `Select`, `Checkbox`, `Switch`
- **Icons** (`components/icons/`): `Icon`
- **Display** (`components/display/`): `Card`, `Badge`
- **Metrics** (`components/metrics/`): `KpiCard`, `ScoreCircle`
- **Audit** (`components/audit/`): `WaveformPlayer`, `Transcript`
- **Feedback** (`components/feedback/`): `Dialog`, `Toast`, `Tooltip`, `StateView`, `Skeleton`, `SkeletonCard`
- **Navigation** (`components/navigation/`): `Tabs`

`StateView` covers empty / error / processing placeholders (e.g. "Henüz arama yok", "Senaryo yok", "Audit işleniyor"); `Skeleton` / `SkeletonCard` are the shimmer loading states. Every UI-kit screen and template renders ready / loading / empty / error variants.

### Intentional additions
Beyond the standard shadcn-style set, three **domain** primitives the audit product needs: `ScoreCircle` (radial call score), `WaveformPlayer` (recording scrubber), `Transcript` (speaker-attributed, sentiment-highlighted). `KpiCard` is a composed metric tile. `Icon` wraps the Lucide glyph set.

## Accessibility (WCAG AA)
- Score bands come in two tiers: **vivid** `--score-high|mid|low` for large numbers, rings, and bar fills; **AA-safe** `--score-high-text` (`#15803D`), `--score-mid-text` (`#B45309`), `--score-low-text` (`#DC2626`) for small (14–16px) text. Small score numbers use the `-text` tokens, are ≥ 16px and semibold. `window.scoreFill()` / `window.scoreText()` (in the kit) pick the right one. Dark theme has lighter `-text` variants for contrast on navy.
- KPI trend deltas use the AA-safe tones too.

## Fonts
Active by default via Google Fonts CDN. A ready-to-enable **self-host** scaffold lives in `tokens/fonts-selfhost.css` (`@font-face` + `local()` first) with the required `.woff2` filenames documented in `assets/fonts/README.md` — drop the OFL binaries in, add one `@import` to `styles.css`, remove the CDN line for a fully offline / KVKK-friendly build.

## Logo
`assets/logo/` — an “audit + soundwave” mark (rising voice bars + a check): `mv-mark.svg` (tintable, `currentColor`), `mv-mark-tile.svg` (blue tile), `favicon-32.svg`, `mv-wordmark-light.svg`, `mv-wordmark-dark.svg`. The icon-only tile is for the collapsed sidebar. This is an original mark generated for the brief (no logo was supplied) — confirm or replace.

## UI kits
- **`ui_kits/dashboard/`** — the full Mystery Voice web dashboard: Overview, Numbers/Targets, Scenarios, Call Detail, Scheduling. Interactive click-through with TR/EN + light/dark toggles. See its `README.md`.
- **`ui_kits/marketing/`** — the marketing / landing site (static): sticky nav, asymmetric hero with animated waveform + 0→92 score counter, logo marquee, how-it-works, alternating feature blocks, metrics band, security row, FAQ accordion, closing CTA, mega footer. Single blue accent, navy dark bands, Inter/Inter Tight/JetBrains Mono; scroll-reveal + counters with full `prefers-reduced-motion` fallbacks.

## Templates
`templates/<slug>/` — reusable DC starting points consuming projects can copy. `Dashboard` is the full interactive app (nav + all 5 screens + state switch); `Overview`, `Targets`, `Scenarios`, `CallDetail`, `Schedule` are per-screen shells to derive new screens from. All share `templates/dashboard/DashboardApp.jsx` (auto-assembled from the UI kit) and load the DS via each folder's `ds-base.js`.

## Foundations
Specimen cards in `foundations/` (Colors, Type, Spacing, Brand) render the live tokens.

## Index / manifest
- `styles.css` — global entry (consumers link this). `@import`s the token files only.
- `tokens/` — `fonts.css` (CDN), `fonts-selfhost.css` (opt-in), `colors.css`, `typography.css`, `spacing.css` (spacing + radius + shadow + motion).
- `components/<group>/` — `<Name>.jsx` + `.d.ts` + `.prompt.md`, one `*.card.html` per group.
- `foundations/` — foundation `@dsCard` specimens.
- `assets/logo/`, `assets/fonts/` — brand mark + self-host font drop-zone.
- `ui_kits/dashboard/` — dashboard recreation. `templates/` — reusable DC templates.
- `SKILL.md` — Agent-Skills-compatible entry.
- Generated (do not edit): `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.
