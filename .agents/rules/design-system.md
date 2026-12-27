---
trigger: glob
description: Graphite Copper design and accessibility rules for UI files
globs: "**/*.tsx, **/*.css"
---
- Use the CSS tokens from `docs/BLUEPRINT.md` section 2. No hard-coded colors in components.
- No copper (`--accent`) for small text on glass. Inputs use `--control-border`.
- Fonts are self-hosted: Space Grotesk, Inter, JetBrains Mono.
- Semantic HTML, one H1, visible `:focus-visible`, tap targets 44px or more.
- Check 375px, 768px and 1280px; nothing scrolls sideways at 320px.
- Every motion respects `prefers-reduced-motion`. No sound.
