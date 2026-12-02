---
name: maker
description: "Design presentation slides, infographic pages, and PPT-style visuals as 1600x900 HTML slides with optional PPT export. Use when the agent needs to walk the user through theme, style, and presentation structure selection, generate one or more static HTML slides whose layouts follow the chosen structure, or render finished slides into a high-fidelity image-based PPTX."
metadata:
  version: "0.4.0"
---

# Slides Maker (`maker`)

Design each slide as a standalone `1600x900` static HTML file using `./references/` and `./styles/<Theme>/<style-name>.md`, then export to PPT only when requested.

Active theme: `General` (`./styles/General/` — `risograph-print.md`, `bauhaus-geometry.md`, `neo-brutalism.md`, `memphis-pop.md`, `diagonal-cobalt.md`, `seminar-geometric.md`, `noir-ribbon.md`, `grid-doodle.md`, `cobalt-volt.md`, `marine-marigold.md`).

---

## 3-Step Interactive Quiz Flow (`Theme -> Style -> Presentation Structure`)

Keep the interactive quiz crisp and identical across **Antigravity** (`ask_question`), **Claude / Claude Code** (`AskUserQuestion`), and **Codex / ChatGPT** (numbered menu `1.`–`N.` when no picker tool exists). Always respect host option limits: max **9** per page in Antigravity (`1–8` + `9: More options →`), max **4** per page in Claude Code (`1–3` + `4: More options →`), or full numbered list in Codex/CLI.

1. **Step 1 — Theme** *(skip if theme or style is already specified)*:
   - Read [theme-selector.md](./references/theme-selector.md).
   - Ask the user to choose a theme via the interactive picker, marking the best fit `(Recommended)` first (include `Auto-select best fit` when only 1 theme exists so `minItems >= 2`). Wait for their choice.
2. **Step 2 — Style** *(skip if a specific style is already specified)*:
   - Read [style-selector.md](./references/style-selector.md).
   - Show the bundled preview gallery using the host's best visual method:
     - **Antigravity:** Write `style_gallery.html` in the artifact directory (`write_file` with `UserFacing: true, RequestFeedback: false`), copy `./styles/<Theme>/previews/gallery_widget.html` into it, and embed `<agent-embed src="file:///<ArtifactDir>/style_gallery.html"></agent-embed>` right above `ask_question`.
     - **ChatGPT / Claude Web:** Embed `./styles/<Theme>/previews/gallery.jpg` inline.
     - **Codex / Claude Code CLI:** Link to `./styles/<Theme>/previews/gallery.jpg` and `./styles/<Theme>/previews/gallery_widget.html`.
   - Present **all** styles in the chosen theme using **clean style names only** (never `Style X` or internal IDs). Prefix **1–2 best-fit styles** for the topic with `(Recommended)` and place them **first**. Paginate cleanly (`More styles →` / `← Back`). Wait for their choice.
3. **Step 3 — Presentation Structure** *(skip if the user provided page-by-page Markdown `Page 1`, `Page 2`, ... or already named a structure)*:
   - Read [presentation-structure-selector.md](./references/presentation-structure-selector.md).
   - Present **all 12 presentation structures** as selectable options, prefixing **1–2 best-fit structures** with `(Recommended)` and placing them **first**, paginated to host limits (`More structures →` / `← Back`). Wait for their choice.
   - When page-by-page Markdown **is** provided, follow the user's Markdown page structure instead of reorganizing their pages.

Default quiz language to English (keep generated slide copy in the user's source language unless translation is requested). Never hide non-recommended options.

---

## Lean Reference Loading (Token-Efficient, High Quality)

Load only what the current deck actually needs — do **not** read unused selector or rubric files:

| When | Read |
|---|---|
| Always (before writing HTML) | The chosen style file `./styles/<Theme>/<style-name>.md` |
| Always (for layout blueprints) | Only the relevant cover + structure prototype sections of [layout-prototypes.md](./references/layout-prototypes.md) |
| Only if strict tables, org charts, or framework diagrams | [geometry-preserve.md](./references/geometry-preserve.md) |
| Only if `quality_tier` is `client-facing` or `public-stage` | [presentation-quality-rubric.md](./references/presentation-quality-rubric.md) |
| Only when delivering HTML in Antigravity (`<= 6` slides or inline requested) | [chat-preview-widget.md](./references/chat-preview-widget.md) |
| Only when authoring/fixing a style | `./research/avoid-ai-design/why-designs-look-like-ai.md` and `./styles/README.md` |

Detailed specs remain available in [safe-zone.md](./references/safe-zone.md), [presentation-layout-rules.md](./references/presentation-layout-rules.md), and [html-review-checklist.md](./references/html-review-checklist.md) whenever deeper reference is needed.

---

## Core Slide Rules (Non-Negotiable)

- **Canvas & Output:** Fixed `1600x900` static HTML + CSS + inline SVG only (no JS in slide files; no external images except Google Fonts). Save one file per slide (`slide_01.html`, `slide_02.html`, ...) in `./outputs/html/` (or the conversation artifact directory if no workspace is open).
- **Safe Zone:** All primary content lives inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`). Never place body content in the top (`0–96px`) or bottom (`804–900px`) reserved bands.
- **Chrome Default (`chrome=none`):** Omit `.chrome-top` and `.chrome-bottom` by default. Only add small footer text when the user supplies real sources/citations/footnotes or explicitly requests page numbers. Never print internal style names or layout IDs on slides.
- **Typography Hard Minimums:** Display Title `44px`, Section Heading `28px`, Body `22px`, Table Header `20px`, Table Cell / Support Copy `18px`, Label / Caption `16px`, Chrome Page Number `14px`. Never shrink below these minimums — edit copy, split the slide, or rebuild hierarchy instead.
- **Layout & Style Fidelity:** Follow the chosen style's native palette, typography, whitespace, and anti-AI rules faithfully (no reflexive hairline dividers, generic SaaS card kits, or unrequested gradients/glassmorphism). Do not repeat the same layout prototype on consecutive slides (a 10-slide deck must use at least 5 distinct prototypes). Recompose dense Markdown/tables into presentation-friendly blocks unless strict geometry preservation is required.

### Base HTML Shell

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=1600">
  <title>Slide Title</title>
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #e0e0e0; overflow: hidden; }
    .slide { position: relative; width: 1600px; height: 900px; overflow: hidden; }
    .main-frame { position: absolute; left: var(--edge, 96px); right: var(--edge, 96px); top: 108px; bottom: 96px; z-index: 3; }
  </style>
</head>
<body>
  <div class="slide"><main class="main-frame"><!-- Primary content --></main></div>
</body>
</html>
```

---

## Tiered Second-Pass Review (High Quality, Lower Usage)

Never hand off first-draft HTML without a review pass:

- **Default (`quality_tier=standard`):** Perform a rigorous **HTML/CSS code audit** across every generated slide before delivery — verify safe-zone bounds (`108px–804px`), typography minimums, line counts/wrapping (no orphan words or box overflow), contrast, consecutive layout variety, and style fidelity. Fix any issue with the smallest style-faithful edit.
- **Visual Audit (`quality_tier=client-facing` / `public-stage`, `deliverable=ppt`/`both`, or when the user asks to verify visually):** Render PNGs with `./scripts/render_slides.mjs`, visually inspect every rendered slide for collisions/clipping/balance, revise HTML as needed, and re-verify before export.

---

## Delivery: Inline Chat Preview & Optional PPT Export

### Inline Chat Preview (HTML Decks)
- **Antigravity (`1–6` slides, or whenever inline preview is requested):** Follow [chat-preview-widget.md](./references/chat-preview-widget.md) to write a self-contained `deck_preview.html` in the conversation artifact directory (`write_file` with `ArtifactMetadata: { UserFacing: true, RequestFeedback: false }`) and embed `<agent-embed src="file:///<artifact_path>/deck_preview.html"></agent-embed>` in your reply alongside the clickable `./outputs/html/slide_XX.html` links.
- **Large decks (`7+` slides) or CLI hosts (Claude Code / Codex):** Run `node ./scripts/build_chat_preview.mjs --input ./outputs/html --output ./outputs/html/preview.html` (zero LLM output tokens) and link to `preview.html` plus the individual slide files.

### PPT Export (`deliverable=ppt` or `both`)
```powershell
node .\scripts\render_slides.mjs --input .\outputs\html --output .\outputs\rendered
node .\scripts\export_ppt.mjs --input .\outputs\rendered --output .\outputs\ppt\deck.pptx
```
Each slide exports as a full-bleed 16:9 PNG inside the PPTX for pixel fidelity.

---

## Defaults Summary
`chrome=none` · `geometry_mode=auto` · `quality_tier=standard` · `speaker_notes_mode=none` · `deliverable=html`
