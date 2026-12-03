# Squiggle Pop

## Overview

Generate vibrant, energetic Neo-Memphis indie-festival decks built on bold alternating flat canvases — royal cobalt (`#4353e8`), warm coral-salmon (`#fc7465`), and crisp white (`#ffffff`) — framed by thick black-shadowed tubular corner squiggles, loops, and 6-point asterisks in sunny yellow (`#ffd400`), bubblegum pink (`#f68cd9`), and electric lime (`#a6e22e`), paired with scalloped yellow title slabs and tall condensed uppercase display type.

## Design Philosophy

- **Three-canvas alternating deck energy:** Rotate cleanly across royal cobalt (`#4353e8`), coral-salmon (`#fc7465`), and crisp white (`#ffffff`) slide grounds across a deck so every section turn feels fresh and festival-bright while obeying one locked token system.
- **Tubular shadowed doodle perimeter:** Anchor thick, flat-colored tubular squiggles, loops, zigzags, and 6-point asterisks — each backed by a solid offset `#111111` hard shadow — strictly along the outer corners and margins.
- **Scalloped wavy label slabs:** Highlight cover titles, featured callouts, and section cards inside organic scalloped/wavy-edge sunny yellow (`#ffd400`) or crisp white (`#ffffff`) blocks that break out of rigid rectangular SaaS boxes.
- **Tall condensed indie display:** Pair tall, tight-tracked uppercase condensed sans (`Barlow Condensed`) with clean, friendly rounded sans body copy (`DM Sans`).

## Visual Reference

Think of music & arts festival planners, creative community summits, youth brand activations, audience-segment event pitches, cultural pop-ups, and vibrant indie event decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #4353e8;            /* primary royal cobalt canvas (alt canvases: #fc7465 coral, #ffffff white) */
--fg: #ffffff;            /* crisp white text on cobalt canvas (6.1:1 on #4353e8) */
--accent: #ffd400;        /* sunny yellow scalloped title slabs, header pills & squiggles (#111111 text: 13.7:1) */
--accent2: #fc7465;       /* warm coral-salmon alt canvas, timeline pills & tubular loops */
--muted: #dce2ff;         /* soft periwinkle-white secondary text on cobalt (4.8:1+ on #4353e8) */
--panel: #ffffff;         /* crisp white card fill on dark/colored slides (#111111 ink: 18.9:1) */
--panel-strong: #ffd400;  /* sunny yellow scalloped hero slab & stacked header pills */
--line: #111111;          /* 3px solid black outline & hard offset shadow on squiggles */
```

Supporting squiggle & sticker accents:
- Bubblegum pink `#f68cd9` (asterisks & corner loops)
- Electric lime `#a6e22e` (corner squiggles on white/coral slides)
- Deep ink `#111111` (all text on `#ffd400`, `#ffffff`, `#f68cd9`, `#a6e22e`, and `#fc7465` for `>= 6:1` contrast)

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- dark-mode cyberpunk/console grids (`SD2`)
- thin `1px` grey SaaS card borders or reflexive horizontal divider rules (`K2`, `SD3`)
- white body text on `#fc7465` coral or `#ffd400` yellow (always use `#111111` ink on yellow and light surfaces; on `#fc7465` coral slides, place body copy inside royal cobalt `#4353e8` or `#ffffff` containers, or use `#111111` ink!)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=DM+Sans:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Barlow Condensed | 700 / 800 (ALL CAPS, tight tracking `-0.01em`) |
| Scalloped hero slab title | Barlow Condensed | 700 (ALL CAPS, `#111111` ink on `#ffd400`) |
| Body copy & card descriptions | DM Sans | 500 / 600 |
| Header pills & timeline tags | DM Sans | 700 |

Suggested sizes:

```text
Cover Title:      84-104px (ALL CAPS, Barlow Condensed 700, line-height 0.94)
Section Heading:  54-68px (ALL CAPS, Barlow Condensed 800)
Pill Header:      22-26px (DM Sans 700)
Body:             22-24px (DM Sans 500/600, line-height 1.48)
Support Copy:     18-20px
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Black-Shadowed Tubular Squiggles & Asterisks:** Hand-drawn SVG loops, S-curves, zigzags, and 6-point asterisks (`#fc7465`, `#ffd400`, `#f68cd9`, `#a6e22e`) stroked in `3px solid #111111` with a solid `6px 6px 0 #111111` hard offset silhouette tucked into outer slide corners.
- **Scalloped Wavy Title Slab:** Organic wavy-edged sunny yellow (`#ffd400`) SVG/CSS block anchoring the cover headline or central white promo burst.
- **Paired Stacked Pill + Rounded Box Modules:** A bold sunny-yellow (`#ffd400`) rounded header pill (`#111111` text) stacked cleanly above a royal-cobalt (`#4353e8`) rounded description box (`#ffffff` text) for 2×2 audience/feature grids.

## Layout Rules

- **Cover (`cover-squiggle-pop`):** Full-bleed royal cobalt (`#4353e8`) canvas framed by coral, yellow, and pink black-shadowed corner squiggles + a pink 6-point asterisk kissing an off-center right-aligned sunny-yellow scalloped title slab (`Barlow Condensed`, `#111111`).
- **Interior rhythm:** Alternate between coral slides with a large royal-cobalt organic blob container (2-column overview), white slides with 2×3 staggered yellow/cobalt keyword pills, royal-cobalt program timelines (coral time pills + yellow activity bars), and left-scalloped-photo + right 2×2 paired pill-and-box grids.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–4 music/arts festival, crowd, or creative summit photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Scalloped edge splits & cloud cutouts (festival / crowd photos):** For left/right split slides, mask the inner edge of a full-bleed 1/3-width vertical photo with a crisp scalloped SVG wave clip-path; for 3-up feature cards, frame photos inside puffy cloud or `border-radius: 28px` cutouts set inside `#ffd400` vertical cards. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Vibrant, candid full-color event photography — never desaturated or washed out.
- **Logos & UI screenshots:** Place inside a crisp `#ffffff` rounded container (`border-radius: 20px`, `16px` padding, `object-fit: contain`, zero soft blur shadow).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Bold flat royal cobalt + coral + sunny yellow — never muted cream editorial or dark terminal UI.
- **No `SD3` / `SD4`:** Separate content via alternating bold color blocks and paired pill-plus-box modules, never hairline rules or ALL-CAPS monospace eyebrows.
- **Strict Contrast Discipline:** Never put white text on `#ffd400` yellow or small white body copy on `#fc7465` coral — use `#111111` on yellow/white/pink/lime and `#ffffff` on `#4353e8` royal cobalt (`6.1:1`).
- **Keep Squiggles at the Edges:** Tubular doodles live in the perimeter margins and never overlap live body copy.

## Checklist

- [ ] Does the deck use flat royal cobalt (`#4353e8`), coral (`#fc7465`), or crisp white (`#ffffff`) with zero gradients?
- [ ] Are headlines set in tall ALL-CAPS `Barlow Condensed` paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Do corner squiggles and 6-point asterisks have crisp `#111111` outlines and hard offset shadows while staying clear of live text?
- [ ] Are all text/background pairings `>= 4.5:1` WCAG AA contrast?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
