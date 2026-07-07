# Self-hosted fonts

Drop these `.woff2` files here to serve fonts offline / without the Google Fonts CDN. Until they exist, `tokens/fonts.css` falls back to the CDN automatically (no broken text).

Required filenames (referenced verbatim by `tokens/fonts.css`):

**Inter** (UI / body)
- `Inter-Regular.woff2` (400)
- `Inter-Medium.woff2` (500)
- `Inter-SemiBold.woff2` (600)
- `Inter-Bold.woff2` (700)

**Inter Tight** (display headings / hero numbers)
- `InterTight-Medium.woff2` (500)
- `InterTight-SemiBold.woff2` (600)
- `InterTight-Bold.woff2` (700)

**JetBrains Mono** (tabular data)
- `JetBrainsMono-Regular.woff2` (400)
- `JetBrainsMono-Medium.woff2` (500)
- `JetBrainsMono-SemiBold.woff2` (600)

## Where to get them
- Inter & Inter Tight — https://github.com/rsms/inter (OFL)
- JetBrains Mono — https://github.com/JetBrains/JetBrainsMono (OFL)

All three are SIL Open Font License. Once the files are in place, delete the `@import` line at the top of `tokens/fonts.css` for a fully offline, no-third-party build.
