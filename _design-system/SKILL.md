---
name: mystery-voice-design
description: Use this skill to generate well-branded interfaces and assets for Mystery Voice (a B2B AI mystery-shopper call-audit dashboard), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick facts
- **Brand:** Mystery Voice — professional, trustworthy, audit/quality-grade. TR-first, EN supported. WCAG AA.
- **Color:** navy `#0B1E3F` base, electric blue `#2563EB` accent, slate-gray neutrals. Status = green/amber/red, reused as score bands (≥80 / 50–79 / <50).
- **Type:** Inter (UI/body), Inter Tight (display), JetBrains Mono (all numbers/timecodes/IDs). Loaded from Google Fonts.
- **Icons:** Lucide via CDN (`https://unpkg.com/lucide@latest`). No emoji.
- **Feel:** soft radii (cards 12px), light layered shadows, flat quiet backgrounds, understated 120–280ms motion. No gradients (except one chart area-fill), no photos/illustration.

## Files
- `styles.css` — link this; it `@import`s all tokens (`tokens/`).
- `components/` — React primitives; use via `const { Button } = window.MysteryVoiceDesignSystem_<hash>` after loading `_ds_bundle.js`. See each `*.prompt.md`.
- `ui_kits/dashboard/` — full dashboard recreation to copy from.
- `foundations/` — token specimen cards.

To mock a screen: link `styles.css`, load Lucide + React + `_ds_bundle.js`, then compose the primitives (see any `*.card.html` or the UI kit `index.html` for the exact boilerplate).
