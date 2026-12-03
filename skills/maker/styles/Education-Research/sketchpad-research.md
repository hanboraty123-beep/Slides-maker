# Sketchpad Research

## Overview

Generate upbeat, tactile academic notebook decks inspired by student study guides and hand-sketched research posters: a crisp mint-tinted off-white graph-paper canvas (`#fcfdfb` with `#e4efea` gridlines), bold charcoal-ink (`#1f2124`) inline-hatched slab-serif display headlines (`Alfa Slab One` / `Bungee Shade`), multicolor continuous-line ("one-line") corner doodles, dashed golden-yellow loop arrows, and spiral-bound notepad or hard-shadowed ink-header cards.

## Design Philosophy

- **Clean mint-tinted graph paper:** Give the page a fresh, airy `#fcfdfb` canvas ruled with faint `28px` mint-grey (`#e4efea`) gridlines so `#1f2124` charcoal typography and bright continuous-line perimeter doodles feel crisp and scholarly.
- **Hatched slab-serif display presence:** Anchor covers and section headers with bold vintage-inspired slab display (`Alfa Slab One` with an offset hatched/layered ink shadow in `#1f2124`), paired with clean `DM Sans` (`>= 22px`) body copy and uppercase credit labels.
- **Multicolor continuous-line perimeter doodles:** Frame the four outer corners with airy, joyful single-weight (`3px`) monoline doodles in golden yellow (`#f5c23e`), sky blue (`#4b89dc`), coral orange (`#ea6a3d`), emerald green (`#4cae6f`), rose pink (`#e8809b`), and periwinkle (`#8e84c9`), linked by dashed yellow loop arrows.
- **Stationery-inspired content containers:** Organize interior content inside spiral-bound notepad cards (with top ring coils), thick-bordered `#ffffff` cards with solid `#1f2124` header bars and hard offset shadows, or stacked ribbon boxes.

## Visual Reference

Think of student research projects, classroom inquiry decks, academic club presentations, methodology workshops, and playful yet structured university project reports.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #fcfdfb;            /* crisp off-white graph-paper canvas (grid lines: #e4efea every 28px) */
--fg: #1f2124;            /* solid charcoal-black display titles, borders & body copy (16.1:1 on #fcfdfb) */
--accent: #4b89dc;        /* cobalt/sky-blue continuous-line doodle & accent */
--accent2: #ea6a3d;       /* coral-orange continuous-line doodle & accent */
--muted: #4b5258;         /* dark slate secondary notes (7.8:1 on #fcfdfb) */
--panel: #ffffff;         /* crisp white notepad / shadowed card fill */
--panel-strong: #1f2124;  /* solid charcoal card header bar (#ffffff text: 16.1:1) */
--line: #1f2124;          /* 2.5px–3px solid charcoal card border & hard offset shadow */
```

Multicolor continuous-line doodle palette:
- Golden yellow `#f5c23e` (dashed loop arrows & lightbulbs)
- Sky blue `#4b89dc` (writing hands & speech bubbles)
- Coral orange `#ea6a3d` (notepads & sparks)
- Emerald green `#4cae6f` (pencils & checklists)
- Rose pink `#e8809b` (briefcases & highlights)
- Periwinkle lavender `#8e84c9` (notebooks & bubbles)

Forbidden:
- soft blurred drop shadows, gradients, or glassmorphism (`K3`)
- dark-mode backgrounds (`SD2`) or warm beige-terracotta editorial serif styling (`SD1`)
- reflexive `1px` grey divider lines between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=DM+Sans:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Cover lead / arched eyebrow | DM Sans | 700 (ALL CAPS, tracked `0.12em`, `#1f2124`) |
| Display title & section heading | Alfa Slab One | 400 (ALL CAPS, `#1f2124` with crisp `5px 5px 0 rgba(31,33,36,0.22)` offset ink shadow) |
| Body copy & notepad text | DM Sans | 500 / 600 |
| Card header bars & credits | DM Sans | 700 (ALL CAPS) |

Suggested sizes:

```text
Cover Eyebrow:    42-52px (ALL CAPS, DM Sans 700, tracked 0.1em)
Cover Title:      116-138px (ALL CAPS, Alfa Slab One, line-height 0.94)
Section Heading:  48-60px (ALL CAPS, Alfa Slab One)
Subtitle:         26-30px (DM Sans 500)
Body:             22-24px (DM Sans 500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Mint-Tinted Graph Paper Ground:** Crisp `28px × 28px` `#e4efea` gridlines on `#fcfdfb` off-white.
- **Multicolor Continuous-Line Doodles + Dashed Yellow Arrows:** Airy `3px` stroke-only inline SVG notebooks, lightbulbs, writing hands, speech bubbles, and dashed `#f5c23e` curved arrows with solid triangular arrowheads tucked cleanly around the outer perimeter.
- **Spiral-Bound Notepad & Ink-Header Cards:** Crisp `#ffffff` cards (`2.5px solid #1f2124`, `6px 6px 0 #1f2124` hard offset shadow) topped either with solid `#1f2124` header strips or circular spiral-binding rings along the top edge.

## Layout Rules

- **Cover (`cover-sketchpad-research`):** Centered uppercase lead (`RESEARCH`) above a monumental `Alfa Slab One` title (`PROJECT`), concise 2-line subtitle, and clean 2-column presenter credits, framed on all four corners by multicolor continuous-line doodles and dashed yellow loop arrows.
- **Interior rhythm:** Alternate between 3-column ink-header shadowed cards, 3 stacked horizontal shadowed ribbon boxes, 3-column spiral-bound notepad objectives, and 2-column question grids with corner doodles.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 student-project, field-notebook, or workshop photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Shadowed stationery photo frames:** Frame photographs inside crisp `#ffffff` matted cards (`8px` inner white border, `2.5px solid #1f2124` outline, `6px 6px 0 #1f2124` hard offset shadow, zero blur). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos, charts & UI screenshots:** Place inside a `#ffffff` ink-bordered card (`2.5px solid #1f2124`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Bright mint-tinted graph paper + charcoal ink + multicolor monoline doodles — never warm cream terracotta or dark console.
- **No `SD3` / `SD4`:** Separate points via distinct spiral-notepad or ink-header cards rather than `1px` grey divider rules or monospace eyebrows.
- **Zero Blurry Shadows:** Every card and title shadow is hard-edged (`0px` blur).
- **Perimeter Discipline:** Continuous-line doodles frame the outer margins and never cross behind live body text.

## Checklist

- [ ] Is the canvas crisp off-white (`#fcfdfb`) with subtle `28px` mint-grey (`#e4efea`) graph-paper gridlines?
- [ ] Are headlines set in ALL-CAPS `Alfa Slab One` (`#1f2124`) paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Do perimeter continuous-line doodles use bright multicolor strokes + dashed yellow loop arrows while staying clear of live text?
- [ ] Are content cards styled as ink-bordered spiral notepads or hard-shadowed boxes with zero soft blur?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
