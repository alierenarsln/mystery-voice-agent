**Icon** — inline SVG icon from the Lucide set (the family shadcn/ui uses). Requires the Lucide UMD script on the page (`<script src="https://unpkg.com/lucide@latest"></script>`).

```jsx
<Icon name="phone" size={18} />
<Icon name="ShieldCheck" size={20} color="var(--primary)" />
```

Names accept PascalCase or kebab-case. Inherits `currentColor` by default, so it tints with surrounding text. Falls back to a neutral placeholder box if Lucide isn't loaded.
