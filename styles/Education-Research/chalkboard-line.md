# Chalkboard Line

## Overview

Generate vivid, expressive dark-classroom decks inspired by neon chalk markers on a matte blackboard: a deep matte charcoal canvas (`#1a1b1e`) with faint tonal background watermark doodles (`#26282b`), wide heavy blush-pink (`#e89bae`) ALL-CAPS display typography (`Montserrat` 900), warm mustard-yellow (`#f2d04e`) subtitles and numbered step markers, and vibrant multicolor rounded-cap monoline research doodles (sky cyan `#45b8e6`, lime `#78d663`, coral `#eb6b56`, soft lavender `#9b85d6`).

## Design Philosophy

- **Multicolor chalk-marker monoline craft:** Instead of a single acid-green developer accent (`SD2`), use a cheerful, balanced 6-color classroom chalk-marker palette — blush pink, mustard yellow, sky cyan, mint-lime, coral red, and soft lavender — rendered exclusively as crisp, uniform-weight (`4px–5px`, `stroke-linecap: round`) monoline outlines on matte charcoal (`#1a1b1e`).
- **Wide bold blush-pink display + yellow guidance:** Pair wide, heavy ALL-CAPS `Montserrat` (`900`) headlines in blush pink (`#e89bae`) with warm mustard-yellow (`#f2d04e`) subtitles, numbered objective markers, and clean light off-white (`#e8e9eb`) `DM Sans` body copy.
- **Faint background watermark depth:** Tuck very low-contrast (`#25272b`) oversized linework subtly behind the charcoal canvas so open space feels like an authentic studio chalkboard without ever hurting text legibility.
- **Asymmetric doodle-vs-copy splits:** Balance dense left-side or corner monoline doodle clusters against clean, structured right-side typography, numbered learning objectives, and 2×2 text grids.

## Visual Reference

Think of secondary and university literature/ELA courses, research-strategy lessons, reading & synthesis workshops, study-skills briefings, and creative academic lectures.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #1a1b1e;            /* matte charcoal chalkboard canvas (watermark strokes: #25272b) */
--fg: #e8e9eb;            /* crisp light off-white body copy (14.1:1 on #1a1b1e) */
--accent: #e89bae;        /* dusty blush-pink display titles (8.8:1 on #1a1b1e) */
--accent2: #f2d04e;       /* warm mustard-yellow subtitles & step numbers (11.7:1 on #1a1b1e) */
--muted: #b4b7be;         /* cool light-grey secondary copy (8.5:1 on #1a1b1e) */
--panel: #222428;         /* matte elevated charcoal box (when needed) */
--panel-strong: #f2d04e;  /* mustard-yellow badge fill (#1a1b1e ink: 11.7:1) */
--line: #45b8e6;          /* sky-cyan monoline accent stroke */
```

Multicolor monoline stroke palette (uniform `4px–5px` rounded-cap strokes on `#1a1b1e`):
- Sky cyan `#45b8e6`
- Mint lime `#78d663`
- Coral red `#eb6b56`
- Soft lavender `#9b85d6`
- Blush pink `#e89bae`
- Mustard yellow `#f2d04e`

Forbidden:
- glowing neon `drop-shadow` or blurry bokeh halos (`C11`) — strokes must be crisp matte chalk-marker vectors
- single-color acid-green hacker console styling or monospace eyebrows (`SD2`, `SD4`)
- generic rounded SaaS card grids (`K2`) or reflexive `1px` grey divider lines (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Montserrat | 900 (ALL CAPS, `#e89bae` blush pink) |
| Subtitle, presenter & step numbers | DM Sans | 700 (`#f2d04e` mustard yellow) |
| Body copy & bullet lists | DM Sans | 400 / 500 (`#e8e9eb` off-white) |
| Subheadings | Montserrat | 700 (`#f2d04e` or `#45b8e6`) |

Suggested sizes:

```text
Cover Title:      72-92px (ALL CAPS, Montserrat 900, line-height 0.98)
Section Heading:  46-58px (ALL CAPS, Montserrat 900)
Subtitle:         26-32px (DM Sans 700, #f2d04e)
Body:             22-24px (DM Sans 400/500, line-height 1.52)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Multicolor Monoline Research Collage:** Interconnected rounded-cap (`stroke-linecap: round; stroke-linejoin: round`) inline SVG line-art icons — writing hand + green checklist, blue magnifying glass, connected coral/yellow note cards, lavender laptop frame, gears, and bar charts — clustered along the left half or outer corners.
- **Low-Contrast Chalkboard Watermarks:** Oversized `#25272b` line-art arrows and frames quietly grounding the `#1a1b1e` canvas.
- **Numbered Yellow Objectives:** Bold `#f2d04e` numerals (`01`, `02`, `03` strictly for ordered learning objectives/steps) aligned beside clean off-white paragraphs.

## Layout Rules

- **Cover (`cover-chalkboard-line`):** Left-half dense multicolor monoline research doodle collage; right-half clean yellow course/presenter lead, stacked blush-pink `Montserrat` ALL-CAPS title, and yellow subtitle.
- **Interior rhythm:** Alternate between left-collage + right numbered objectives, open 2×2 concept grids with corner gear doodles, vertical monoline section dividers, and two-step sequential research-process columns.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated literary, classroom, or study-context photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Monoline-framed dark-canvas photos:** Frame photographs inside `border-radius: 16px` containers with a crisp `3.5px solid #45b8e6` (or `#e89bae` / `#f2d04e`) monoline outline and zero blurred glow shadow. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a `#ffffff` or `#222428` rounded frame (`3px solid #f2d04e`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` (Dark Console):** Warm multicolor classroom chalk markers (blush pink, mustard yellow, cyan, lime, coral, lavender) — never monochrome neon-green terminal UI or monospace eyebrows.
- **No `C11` Neon Glow Blur:** Keep every vector stroke flat, crisp, and matte.
- **High-Contrast Floor:** `#e8e9eb` (`14.1:1`), `#f2d04e` (`11.7:1`), and `#e89bae` (`8.8:1`) on `#1a1b1e` all pass WCAG AAA.

## Checklist

- [ ] Is the canvas matte charcoal (`#1a1b1e`) with subtle `#25272b` watermark linework?
- [ ] Are headlines in wide ALL-CAPS `Montserrat` (`900`) blush pink (`#e89bae`) paired with mustard-yellow (`#f2d04e`) subtitles and off-white (`#e8e9eb`) `DM Sans` body copy (`>= 22px`)?
- [ ] Are monoline research doodles crisp uniform-weight rounded-cap strokes with zero neon blur?
- [ ] Do doodles stay cleanly separated from live `.main-frame` text?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
