# Style Authoring & Anti-AI Contract

Before creating a new style, adapting a user-provided template into a style or slides, or modifying/fixing any existing style spec (`styles/<Theme>/<style-name>.md`) in this folder, **read and follow [`../research/avoid-ai-design/why-designs-look-like-ai.md`](../research/avoid-ai-design/why-designs-look-like-ai.md) in full**.

## Mandatory Rules for Creating or Fixing Styles

1. **Ground every style in a real-world print or material lineage** using the 5 Grounding Questions (what its world is made of, what it already prints, and what a competitor's template would default to).
2. **Avoid First-Order AI defaults:** No purple/indigo diagonal gradients, no `bg-clip-text` gradient headlines, no `Inter` / system-font monoculture, no centered hero + 3 identical icon-topped feature cards.
3. **Avoid Second-Order ("Tasteful AI") defaults:**
   - Do not converge on warm cream + terracotta/rust + high-contrast serif (`SD1`) or dark console + single acid neon (`SD2`).
   - Do not stamp tracked ALL-CAPS monospace eyebrows (`SD4`), `A · B · C` template chrome, or unnecessary top/bottom margin labels (internal style names, layout IDs, or filler metadata) onto slides. Keep chrome empty by default (`chrome=none`); only add small footer text when the user provides real sources, citations, footnotes, or explicitly requests it.
   - Do not paint or italicize a single word in a headline to manufacture emphasis (`SD5` / `T3`).
   - Do not add decorative `01 / 02 / 03` numerals to unordered points (`SD6`).
   - Do not wrap every group in identical bordered boxes (`K2`), `backdrop-filter` glassmorphism (`K3`), or colored left-border accent stripes (`K4`).
   - Do not stamp reflexive thin horizontal divider lines (`border-top` / `border-bottom` / `<hr>`) between every stacked list item, agenda entry, or highlight block (`SD3`). Separate information with whitespace, alignment, and typographic contrast instead; reserve lines for real data tables or chart baselines.
   - Do not ship one-note palettes (`C10`), blurred glow orbs (`C11`), or muted text below WCAG AA `4.5:1` (`C9`).
4. **Avoid Third-Order ("Handmade Anti-AI") reflexes:** Never force paper grain or organic handcraft textures onto subjects whose world is not tactile, print, or craft-driven.
5. **Pass the 4 Success Tests:** Every style must be **Justified**, **Coherent**, **Not a second-order default**, and **Consistent** across every slide.
6. **Keep runtime, docs, previews, and bundle in sync (and update anti-AI sources on feedback):** Whenever the user flags a pattern as looking like AI, always update `research/avoid-ai-design/why-designs-look-like-ai.md`, `styles/README.md`, the affected `styles/<Theme>/<style-name>.md`, `scripts/slide_engine/`, and synced `skills/maker/` — never patch only the generated HTML. Whenever you add, remove, or modify a theme, style, layout, or template, update **all** related files in the same turn: `styles/<Theme>/<style-name>.md`, `styles/<Theme>/previews/` (`<style-name>.jpg` + regenerated `gallery.jpg` & `gallery_widget.html` via `node ./scripts/build_style_gallery.mjs`), `scripts/slide_engine/` (`styles.mjs`, `shell.mjs`, `renderers.mjs`, `layout_selection.mjs`), `references/theme-selector.md`, `references/style-selector.md`, `references/layout-prototypes.md`, `SKILL.md`, `AGENTS.md`, `README.md`, and sync everything (preserving theme folders, `previews/`, and deletions) into `skills/maker/`, then verify with `node ./scripts/check_shared_engine_usage.mjs`.
