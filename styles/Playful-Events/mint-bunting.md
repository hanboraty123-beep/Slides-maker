# Mint Bunting

## Overview

Generate cheerful Y2K campus-event and community scrapbook decks built on alternating pastel mint (`#c9f2eb`) and bubblegum-pink (`#f8bdd7`) wavy checkerboard canvases, crisp `#ffffff` banners with solid `#111111` ink outlines and hard offset shadows, unrolled paper scroll ribbons, buttery-yellow pennant bunting flags (`#fad866`), emerald filmstrip corner borders (`#34b88b`), and black-outlined circular portrait badges.

## Design Philosophy

- **Alternating pastel wavy checkerboards:** Alternate softly between pale mint (`#c9f2eb` / `#ddf8f3`) and pastel bubblegum pink (`#f8bdd7` / `#fcd4e6`) wavy checkerboard grounds across slides so multi-slide event plans feel cohesive yet lively.
- **Ink-outlined banners & unrolled scrolls:** Anchor titles and section headers in crisp `#ffffff` rounded rectangles, comic speech bubbles, or unrolled horizontal paper scrolls (`3px solid #111111`, `6px 6px 0 #111111` hard offset shadow) that guarantee razor-sharp `#111111` legibility.
- **Festive campus perimeter trim:** Frame covers and transitions with yellow/blue pennant bunting flags (`#fad866`), curved emerald filmstrip edge bands (`#34b88b`), 4-point sparkle stars, and groovy diagonal stripe ribbons along the outer margins.
- **Friendly rounded retro lettering:** Pair warm, playful rounded display type (`Fredoka`) with clean, approachable sans body copy (`Quicksand`) inside white and pastel pill containers.

## Visual Reference

Think of college orientation weeks, student-organization event plans, campus festivals, committee/sponsor introductions, club schedules, and upbeat community workshops.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #c9f2eb;            /* pastel mint wavy checkerboard base (alt check: #ddf8f3; alt slide bg: #f8bdd7 / #fcd4e6) */
--fg: #111111;            /* solid ink black headlines, outlines & body copy (16.4:1 on #c9f2eb, 18.9:1 on #ffffff) */
--accent: #f687b8;        /* bubblegum pink pills, ribbons & accents */
--accent2: #56a8e5;       /* cerulean sky-blue pills, ribbons & committee badges */
--muted: #38464a;         /* dark charcoal-teal secondary notes (8.8:1 on #c9f2eb) */
--panel: #ffffff;         /* crisp white banner, scroll & pill container fill */
--panel-strong: #fad866;  /* buttery yellow bunting flags, sponsor bars & highlight badges (#111111 ink: 14.1:1) */
--line: #111111;          /* 3px solid comic/scrapbook black ink border */
```

Supporting festive accents:
- Emerald filmstrip green `#34b88b`
- Soft pastel blue `#8ecae6` (committee nameplates with `#111111` ink)

Forbidden:
- soft blurred drop shadows, gradients, or glassmorphism (`K3`)
- dark-mode palettes or high-contrast serif corporate styling (`SD1`, `SD2`)
- white text on pastel mint, pink, yellow, or sky-blue pills (always use solid `#111111` ink on all pastel fills for `>= 8:1` contrast!)
- reflexive `1px` grey divider rules between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & banner heading | Fredoka | 700 (ALL CAPS for cover, Title Case for interior banners) |
| Scroll subtitle & subheadings | Fredoka | 600 (Title Case) |
| Body copy, schedules & checklist items | Quicksand | 600 / 700 |
| Pill tags, badges & status chips | Fredoka | 600 |

Suggested sizes:

```text
Cover Title:      72-88px (ALL CAPS, Fredoka 700, inside white ink-outlined banner)
Scroll Subtitle:  32-40px (Fredoka 600, inside hanging scroll ribbon)
Section Heading:  44-56px (Fredoka 700, inside white pill or speech bubble)
Body / List Item: 22-24px (Quicksand 600, line-height 1.48)
Nameplate / Pill: 20-24px (Fredoka 600)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Low-Contrast Pastel Wavy Checkerboard:** Inline SVG undulating checkerboard pattern in pale mint (`#c9f2eb` / `#ddf8f3`) or pastel pink (`#f8bdd7` / `#fcd4e6`) across the full canvas.
- **Hanging Scroll Banner & Pennant Bunting:** Wide `#ffffff` title box (`3px solid #111111`, `6px 6px 0 #111111`) paired with a hanging paper scroll ribbon underneath and diagonal yellow (`#fad866`) pennant bunting flags draping across lower corners.
- **Emerald Filmstrip Corner Trim & Sparkles:** Curved emerald (`#34b88b`) black-outlined filmstrip ribbons with white sprocket holes along the outer left/right edges, accented with crisp 4-point sparkles and 5-point stars.
- **Stacked White Pill Cards & Status Rows:** Crisp `#ffffff` pill bars (`border: 2.5px solid #111111`, `4px 4px 0 #111111`) paired with pastel pink (`#f687b8`), sky blue (`#56a8e5`), or buttery yellow (`#fad866`) status tags.

## Layout Rules

- **Cover (`cover-mint-bunting`):** Pale mint wavy checkerboard with a top oval organizer badge, centered wide white ink-outlined title box + hanging scroll subtitle banner, flanked by yellow pennant bunting and curved emerald filmstrip edges.
- **Interior rhythm:** Alternate between pastel-pink speech-bubble + stacked white pill lists, mint 2×2 or 2×3 circular-portrait committee grids with pastel nameplates, structured 4-column clipboard schedule tables, and horizontal checklist progress trackers.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 campus orientation, student-club, or outdoor event photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Black-outlined circular portrait badges (committee / speakers / sponsors):** Use `border-radius: 50%` (`object-fit: cover; object-position: center 20%`) with a crisp `3px solid #111111` ink ring and zero blur, paired beside a pastel pink (`#f687b8`), sky blue (`#56a8e5`), or yellow (`#fad866`) pill nameplate.
- **Rounded venue / event photo cards:** Frame rectangular photos inside `border-radius: 20px` containers with `3px solid #111111`, `6px 6px 0 #111111`, and an optional `6px` `#ffffff` mat.
- **Logos & UI screenshots:** Place inside a `#ffffff` pill or rounded card (`3px solid #111111`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Stay bright, joyful pastel mint/pink scrapbook — never muted warm-cream serif or dark console.
- **No `SD3` / `SD4`:** Separate list entries with distinct ink-outlined white pill containers rather than `1px` grey horizontal rules or tracked ALL-CAPS mono eyebrows.
- **Ink-First Contrast:** Always use `#111111` text on white, mint, pink, yellow, and sky-blue fills (`>= 8:1` contrast) — never low-contrast white text on pastels.
- **Zero Soft Blur:** Keep all banner, scroll, and pill shadows crisp `0px`-blur `#111111` offsets.

## Checklist

- [ ] Is the canvas a low-contrast pastel mint (`#c9f2eb`) or pastel pink (`#f8bdd7`) wavy checkerboard?
- [ ] Are titles set in `Fredoka` (`700`) inside crisp `#ffffff` ink-outlined banners/scrolls, paired with `Quicksand` body copy (`>= 22px`)?
- [ ] Do all banners, pills, and photo frames use solid `2.5px–3px #111111` borders and hard zero-blur shadows?
- [ ] Is `#111111` ink used on all pastel and white surfaces for high contrast?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
