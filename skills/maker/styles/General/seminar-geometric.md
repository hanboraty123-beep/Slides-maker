# Seminar Geometric

## Overview

Generate bold, modern mid-century geometric slides rooted in academic research seminars and Bauhaus-retro vector posters: four flat matte surfaces (**matte charcoal**, **warm ivory**, **deep plum**, and **cerulean teal**) unified by **tangerine orange** focal shapes, tightly tracked grotesque display type, borderless oversized rounded content panels, and flat geometric vector ornaments.

## Design Philosophy

- **Four-surface flat matte alternation:** Alternate across slides between matte charcoal (`#2b2b2a`), warm ivory (`#f5efe6`), cerulean teal (`#2389ad`), and deep plum (`#4d315c`) to pace narrative chapters without gradients, shadows, or paper grain.
- **Oversized mid-century vector anchors:** Pair concise left-aligned copy with bold geometric vector compositions (stacked overlapping ovals, 6- and 8-petal flower bursts, cropped circle matrices with a single focal dot, 4-point concave stars, and split semi-circles).
- **Borderless solid-fill panels:** On light ivory slides, anchor key frameworks inside large, generous rounded-corner solid panels (`border-radius: 36px`, zero border, zero drop shadow) in deep plum, matte charcoal, or burnt tangerine.
- **Tight grotesque display authority:** Set Title Case headlines in regular-to-medium weight `Space Grotesk` with tight tracking (`-0.04em`) and tight leading (`0.96`), contrasting sharply with open, legible `Hanken Grotesk` body copy.

## Visual Reference

Think of mid-century university symposium posters, modern research seminar decks, and Swiss-Bauhaus geometric graphic editions — flat opaque vector color fields with zero photographic clutter.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
/* Core Light Surface */
--bg: #f5efe6;            /* warm archival ivory */
--fg: #2b2b2a;            /* matte charcoal ink (12.8:1 on #f5efe6) */
--accent: #1b7393;        /* deep cerulean for titles on light (4.95:1 on #f5efe6) */
--accent2: #f37329;       /* electric tangerine — geometric anchors & dark-surface subheads */
--muted: #52514e;         /* warm charcoal muted ink (7.1:1 on #f5efe6) */
--line: rgba(43, 43, 42, 0.14);

/* Alternating Full-Bleed & Card Surfaces */
--surface-charcoal: #2b2b2a;  /* paired with #f5efe6 text (12.8:1) & #f37329 subheads (5.7:1) */
--surface-plum: #4d315c;      /* paired with #f5efe6 text (10.1:1) & #ff9a52 large headings */
--surface-cerulean: #2389ad;  /* paired with #ffffff / #f5efe6 display headings & dark/white copy */
--surface-orange: #c94d0c;    /* WCAG-safe burnt tangerine card for #ffffff text (4.6:1); use #f37329 for non-text shapes or with #1f1f1e ink */
--dot-cyan: #59a5bf;          /* softer cyan-teal for geometric dot grids */
```

Contrast & surface-ownership rules:

- **Every text block must pass WCAG AA (`>= 4.5:1`) on its exact opaque surface:**
  - On `#f5efe6` ivory: use `#2b2b2a` body ink and `#1b7393` cerulean titles.
  - On `#2b2b2a` charcoal: use `#f5efe6` headlines/body and `#f37329` tangerine subheadings (`5.7:1`).
  - On `#4d315c` plum: use `#f5efe6` headlines/body (`10.1:1`); use `#ff9a52` only for bold `>= 24px` subheadings.
  - On `#2389ad` cerulean: use `#ffffff` bold headlines (`>= 32px`) and `#14191c` or `#ffffff` high-contrast copy (darken to `#1b6f8d` `5.5:1` whenever setting `22px` white body paragraphs directly on cerulean).
  - On orange cards: use `#c94d0c` with `#ffffff` text (`4.6:1`) OR `#f37329` with `#1f1f1e` dark ink (`5.7:1`).
- **Keep decorative vector motifs clear of reading zones:** Geometric flowers, stars, and circle matrices occupy dedicated visual columns or corners so live text never collides with high-contrast shapes.

Forbidden:

- gradients, drop shadows, glow effects, or `backdrop-filter` blur
- paper grain, halftone noise, or organic handcraft textures (Third-Order Anti-AI reflex)
- serif fonts or warm-cream + muted-terracotta editorial cosplay (`SD1`)
- reflexive thin horizontal divider lines between every stacked item (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;700;900&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English display title | Space Grotesk | 400 / 500 |
| English subheadings & emphasis | Space Grotesk | 600 / 700 |
| English body copy & lists | Hanken Grotesk | 400 / 500 / 700 |
| Chinese title | Noto Sans SC | 700 / 900 |
| Chinese body | Noto Sans SC | 400 / 700 |

Suggested sizes:

```text
Display Title (EN):   64-104px (letter-spacing: -0.04em, line-height: 0.96)
Display Title (CN):   48-68px
Section Heading:      28-36px
Body (EN):            22-24px (line-height: 1.48)
Body (CN):            24-26px
Support Copy:         18-20px
Label / Caption (EN): 16-18px
Page Number:          14px
```

### Chinese And English Pairing

- Use `Noto Sans SC` (`700` / `900`) for Chinese display headlines and `Noto Sans SC` (`400` / `700`) for Chinese body copy, paired with `Space Grotesk` for Latin numerals, process labels, and English subtitles.
- Keep Title Case on English headlines; avoid ALL-CAPS tracked monospace eyebrows (`SD4`).

## Background Treatment

- Uses flat matte warm ivory (`#f5efe6`) on light slides with **zero paper grain**, alternating across slides with charcoal (`#2b2b2a`), deep plum (`#4d315c`), and cerulean (`#1b7393` / `#2389ad`).

## Geometric Vector Motifs (Inline SVG)

- **Stacked Ovals & Flower Burst (Cover / Closing):** Three horizontally stacked tangerine/ivory overlapping ellipses anchored to one edge, overlaid by a bold 8-petal cerulean rounded flower.
- **Focal Circle Matrix (Discussion / Insight):** A clean `4×3` edge-cropped grid of flat cyan-teal (`#59a5bf`) circles on matte charcoal (`#2b2b2a`), with exactly one circle highlighted in electric tangerine (`#f37329`).
- **Borderless Rounded Content Panel (`border-radius: 36px`):** Solid matte plum (`#4d315c`), charcoal (`#2b2b2a`), or burnt tangerine (`#c94d0c`) panel paired with a crisp inline SVG 4-point concave star (`✦`) or oversized quote glyph in the upper-right corner.
- **Process Stage Strip:** 4–5 compact borderless rounded cards alternating tangerine, ivory, and cerulean on a deep plum ground.

## Layout Rules

- Alternate ground polarity across consecutive slides (e.g., Charcoal Cover -> Ivory + Plum Card -> Cerulean Narrative -> Ivory + Charcoal Grid -> Plum Process Strip -> Charcoal + Dot Matrix -> Plum Closing).
- **Separate items with generous whitespace, geometric markers, and typographic contrast — NOT reflexive hairline divider lines (`SD3`).**
- Keep each slide focused on one clear visual anchor (either a bold geometric vector composition OR a solid rounded content panel — never both competing in the same reading zone).

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated, non-watermarked field, lab, or speaker photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Light Photo Accent (Auto-Sourced When None Provided):** Include 1–2 curated, non-watermarked real-world photos (e.g., field photos, team portraits, or product proof saved locally in `./outputs/html/assets/`) even when the user provides none so decks feel grounded rather than purely vector-generated.
- **Frame:** When photography is included, crop it inside a borderless rounded container (`border-radius: 36px`, `overflow: hidden`, `object-fit: cover`, zero border, zero drop shadow) matching the style's signature panel geometry. Keep text strictly on the opposite solid surface, never overlaid on busy photo regions.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1`:** Never swap the bold 4-surface Bauhaus-retro palette for muted cream + terracotta + serif.
- **No `SD3`:** Never stamp thin `1px` horizontal divider rules between stacked bullet points, objectives, or comparison items — separate with spacing and bold subheads instead.
- **No `SD4` / `SD5` / `SD6`:** No tracked ALL-CAPS monospace eyebrows, no single colored word inside headlines, and no decorative `01 / 02 / 03` numerals on unordered lists.
- **No `K2` / `K3` / `K4`:** No `1px`-bordered shadow cards, no glassmorphism, no colored left-border accent stripes.
- **No Third-Order Paper Reflex:** Zero fake paper grain or distressed brush textures.

## Prohibited Elements

- gradients, drop shadows, blur, or glowing orbs
- unrequested stock photography or 3D renders
- paper grain or organic scrapbook textures
- `Inter`, serif fonts, or monospace micro-labels
- emoji or thin-stroke clip-art icons

## Checklist

- [ ] Are only matte charcoal `#2b2b2a`, warm ivory `#f5efe6`, deep plum `#4d315c`, cerulean `#1b7393`/`#2389ad`/`#59a5bf`, and tangerine `#f37329`/`#c94d0c` used?
- [ ] Are all surfaces and vector shapes strictly flat and matte (zero gradients, zero drop shadows, zero paper grain)?
- [ ] Are headlines set in tight-tracked `Space Grotesk` (Title Case) and body copy in `Hanken Grotesk` (`>= 22px`)?
- [ ] Are reflexive horizontal divider lines (`SD3`) absent between stacked items?
- [ ] Does every text/surface pairing meet WCAG AA (`>= 4.5:1`)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
