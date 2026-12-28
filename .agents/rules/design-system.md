---
trigger: glob
description: Graphite Copper design and accessibility rules for UI files
globs: "**/*.tsx, **/*.css"
---
- Use the CSS tokens from `src/index.css` (Deep Obsidian `#090a0e` + Matte Copper `#f0a84b`). No hard-coded colors in components.
- No copper (`--accent`) for small text on glass. Inputs use `--control-border`.
- Fonts are self-hosted: Bricolage Grotesque (headings), Inter (body), JetBrains Mono (mono/metadata).
- Semantic HTML, one H1, visible `:focus-visible`, tap targets 44px or more.
- Check 375px, 768px and 1280px; nothing scrolls sideways at 320px.
- Every motion respects `prefers-reduced-motion`. No sound.
