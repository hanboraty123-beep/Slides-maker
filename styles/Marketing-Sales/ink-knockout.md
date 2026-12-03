# Ink Knockout

## Overview

Generate bold, unforgettable monochrome sales and brand-narrative decks inspired by independent coffee-shop zines and editorial newspapers: a warm off-white paper canvas (`#faf9f5`), chunky white uppercase display lettering (`DynaPuff`) knocked out inside solid ink-black (`#141414`) horizontal slabs, full-width black summary divider bars, clean 3–4 column minimalist grids, and expressive black-ink line-art editorial illustrations.

## Design Philosophy

- **Strictly monochrome ink-on-paper discipline:** Use zero chromatic accent colors — rely 100% on high-contrast warm off-white paper (`#faf9f5`), solid ink black (`#141414`), and pure white (`#ffffff`) knockout lettering so every message lands with editorial wit and zero visual noise.
- **Chunky knockout title bars:** Knock chunky bouncy white display lettering (`DynaPuff` 700) out of solid `#141414` black horizontal slabs on covers and key transitions, paired with crisp `DM Sans` (`>= 22px`) body copy and compact inverted black label pills.
- **Full-width black anchor bars:** Divide interior slides cleanly with a bold horizontal `#141414` summary banner carrying white knockout takeaway copy, supporting 3–4 clean text columns below.
- **Editorial ink line-art personality (Vector-First):** Punctuate open warm-paper space with crisp `3.5px solid #141414` black-and-white editorial line-art accents (coffee cup, hand gestures, simple geometric icons) anchored cleanly to the right edge, banner center, or bottom-left corner.

## Visual Reference

Think of indie brand sales decks, creative agency credentials, punchy product-positioning narratives, copywriting/editorial pitches, and minimalist monochrome presentations.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #faf9f5;            /* warm off-white editorial paper canvas */
--fg: #141414;            /* solid ink-black headlines, bars, line-art & body copy (17.8:1 on #faf9f5) */
--accent: #141414;        /* solid black knockout title slabs & full-width summary bars */
--accent2: #ffffff;       /* crisp knockout white text on solid black bars (18.6:1 on #141414) */
--muted: #4d4c48;         /* dark warm-grey secondary captions (8.1:1 on #faf9f5) */
--panel: #141414;         /* inverted solid black bar / pill container */
--panel-strong: #141414;  /* solid black column header bar */
--line: #141414;          /* crisp 2px structural rule for column headers */
```

Forbidden:
- any chromatic accent color, gradient, or blurred drop shadow (`K3`)
- dark-mode backgrounds (`SD2`) — keep the canvas predominantly bright warm off-white (`#faf9f5`) with high-impact black ink blocks
- generic grey-bordered SaaS card grids (`K2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DynaPuff:wght@600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Knockout display title & section heading | DynaPuff | 700 (ALL CAPS, white knocked out on `#141414` slab, or `#141414` on paper) |
| Full-width black banner takeaway | DM Sans | 600 (`#ffffff` on `#141414`) |
| Body copy & column text | DM Sans | 400 / 500 (`>= 22px`, `#141414`) |
| Inverted label pills | DM Sans | 600 (`#ffffff` on `#141414`) |

Suggested sizes:

```text
Cover Title:      104-126px (ALL CAPS, DynaPuff 700, white inside #141414 horizontal bars)
Section Heading:  52-64px (ALL CAPS, DynaPuff 700, #141414)
Banner Takeaway:  24-28px (DM Sans 600, #ffffff on #141414 bar)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Stacked Knockout Black Title Slabs:** Bold `#141414` horizontal bars tightly framing oversized white `DynaPuff` ALL-CAPS words (`MARKETING` / `AND` / `SALES DECK`) with a compact inverted black presenter pill below.
- **Full-Width Black Summary Banner:** Crisp horizontal `#141414` ribbon spanning `.main-frame` to carry the slide's single-sentence thesis above a 3-column breakdown.
- **Bold Ink Line-Art Accents:** Crisp `#141414` `4px`-stroked editorial line drawings (takeaway coffee cup entering from right edge, minimal character busts, geometric arrows) with pure `#ffffff` fills.

## Layout Rules

- **Cover (`cover-ink-knockout`):** Generous open `#faf9f5` warm paper with centered stacked solid-black knockout title slabs + compact inverted black presenter pill, and one bold black-ink line-art motif entering cleanly from the right margin.
- **Interior rhythm:** Alternate between centered-header + full-width black banner + 3-column grid spreads, bottom-left line-art + right-aligned narrative splits, and inverted black-header column comparisons.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 high-contrast monochrome editorial photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Light Photo Accent (Auto-Sourced When None Provided):** Include 1–2 curated, non-watermarked real-world editorial photos (saved locally in `./outputs/html/assets/`) even when the user provides none, graded strictly high-contrast monochrome (`filter: grayscale(100%) contrast(1.22)`) inside sharp `border-radius: 0`, `3px solid #141414` frames with zero blurred drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside crisp `#ffffff` frames with `2px solid #141414` border and `16px` padding (`object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Strictly black-and-white editorial zine — zero terracotta accents, zero dark-console UI, zero color gradients.
- **No `SD3` Reflexive Dividers:** Use solid black knockout header bars and generous `#faf9f5` whitespace instead of faint grey horizontal rules.
- **Maximum Contrast:** `17.8:1` (`#141414` on `#faf9f5`) and `18.6:1` (`#ffffff` on `#141414`).

## Checklist

- [ ] Is the palette strictly monochrome (`#faf9f5` warm paper, `#141414` ink black, `#ffffff` knockout white)?
- [ ] Does the cover feature chunky white `DynaPuff` lettering knocked out inside solid `#141414` horizontal bars?
- [ ] Is body copy `>= 22px` in `DM Sans` with generous open paper whitespace?
- [ ] Are line-art illustrations crisp `#141414` ink strokes with zero gradients or soft shadows?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
