# Memphis Pop and Joyful Collision

## Overview

Generate upbeat, expressive slides inspired by 1980s Memphis Group graphic design: joyful geometric collisions, opaque high-contrast color blocks, bold black outlines, and playful rounded display typography (`Fredoka` + `Outfit`). Designed for festivals, education, entertainment, and youth campaigns — never corporate SaaS decks.

## Design Philosophy

- Treat crisp geometric ornaments (zigzags, squiggles, triangles, dots) as intentional graphic co-stars around the perimeter, never obscuring text.
- Collide bright, opaque colors with confidence while enforcing strict `>= 4.5:1` text contrast on every colored block (`C9`).
- Break rigid corporate symmetry with playful tilts and staggered block sizes — never three identical equal-height cards (`L2`).
- Keep the voice cheerful, tactile, and direct without falling back to `Inter` (`T1`) or `Space Mono` ALL-CAPS eyebrows (`SD4`).

## Visual Reference

Think of Ettore Sottsass and Nathalie Du Pasquier graphic prints, museum family-workshop posters, or vibrant festival wayfinding.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 44-64px
```

## Color System

```css
--bg: #faf6ea;            /* warm milk stock */
--ink: #1d1d1f;           /* crisp ink charcoal (15.58:1 on #faf6ea) */
--accent: #e8487f;        /* vibrant magenta-pink — ALWAYS paired with #1d1d1f dark ink (4.54:1); use #b8295c for text on white/milk */
--accent2: #1e5da8;       /* deep cobalt blue — paired with #ffffff text (6.59:1) or large #f7c931 display figures (4.19:1) */
--yellow: #f7c931;        /* sun yellow — ALWAYS paired with #1d1d1f ink (10.70:1) */
--teal: #1ea896;          /* bright teal — ALWAYS paired with #1d1d1f ink (5.69:1) */
--coral: #f06d43;         /* coral orange — ALWAYS paired with #1d1d1f ink (5.59:1) */
--muted: #333338;         /* WCAG AAA (11.6:1 on #faf6ea) */
--line: #1d1d1f;
```

Rules:

- Use `3-4` vibrant opaque colors per slide alongside `#1d1d1f` outlines and `#faf6ea` milk ground.
- Give every colored container a crisp `2.5px` `#1d1d1f` outline.
- Keep all body and label text strictly `#1d1d1f` on yellow (`#f7c931`), teal (`#1ea896`), pink (`#e8487f`), coral (`#f06d43`), white, and milk surfaces. Use `#ffffff` text ONLY on deep cobalt (`#1e5da8`) or `#1d1d1f` ink blocks so every label and paragraph exceeds WCAG AA (`C9`).

Forbidden:

- gradients, blur shadows, glow, or `backdrop-filter` glassmorphism (`K3`)
- low-saturation beige/corporate palettes
- dark-mode grounds
- `Inter` or `Space Mono` ALL-CAPS eyebrows (`T1` / `SD4`)

Pure white `#fff` is allowed on outlined content blocks.

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Noto+Sans+SC:wght@400;700;900&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English display title | Fredoka | 600 / 700 |
| English body, subhead & sticker labels | Outfit | 400 / 600 / 700 |
| Chinese title | Noto Sans SC | 900 |
| Chinese body | Noto Sans SC | 400 / 700 |

Suggested sizes:

```text
Display Title (EN):   68-100px
Display Title (CN):   44-56px
Section Heading:      28-36px
Body (EN):            22-24px
Body (CN):            24-26px
Table Header (EN):    22-24px
Table Header (CN):    24-26px
Table Cell (EN):      20-22px
Table Cell (CN):      22-24px
Support Copy:         18-20px
Label / Caption (EN): 16-18px
Label / Caption (CN): 18-20px
Page Number:          14-16px
```

Use bold sentence-case `Outfit` (`700`) for playful sticker labels instead of tracked ALL-CAPS monospace (`SD4`).

### Chinese And English Pairing

- Keep `Fredoka` for English display headlines and `Noto Sans SC` (`900` / `400`) for Chinese titles and body copy.
- Do not force rounded Latin whimsy onto Chinese via awkward tracking; let color blocks and perimeter shapes carry the Memphis energy.
- Leave extra padding around Chinese text inside tilted or outlined blocks so dense characters stay airy and fast to read.

## Background Treatment

### Layer 1: Base

```css
.slide { background: #faf6ea; }
```

### Layer 2: Light Texture

```css
.slide::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  opacity: 0.04;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
}
```

## Core Decorative Shapes

Keep perimeter Memphis motifs crisp, outlined, and positioned outside primary text zones:

- **Zigzag / Squiggle:** `3px` stroke in magenta-pink `#e8487f` or coral `#f06d43`.
- **Outlined Circle / Square / Triangle:** `2.5-3px` `#1d1d1f` border filled with teal `#1ea896`, cobalt `#1e5da8`, or sun yellow `#f7c931`.
- **Dot Cluster:** crisp `3px` cobalt dots placed strictly as a corner accent, never as a faint full-canvas SaaS dot grid (`L10`).

## Layout Rules

- Frame corners and edges with `4-8` crisp Memphis shapes while keeping the central reading safe zone clean and legible.
- Stagger block proportions and apply light playful tilts (`-1.5deg` to `1.5deg`) rather than machine-stamped 3-card grids (`L2`).
- Keep negative space around `25-35%` so energetic layouts still project cleanly in a room.

## Component Patterns

- Display title: `Fredoka` (`700`) or `Noto Sans SC` (`900`) in `#1d1d1f`.
- Content block: opaque bright fill, `2.5px` `#1d1d1f` outline, hard `5px 5px 0 #1d1d1f` shadow.
- Label tag: bold `Outfit` (`700`) inside a slightly tilted outlined tag.
- List markers: varied outlined geometric shapes (circle, square, triangle) — never checkmarks inside soft pastel circles (`K14`).
- Divider: crisp SVG zigzag or squiggle.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 vibrant, non-watermarked event, lifestyle, or product photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Crisp `2.5px solid #1d1d1f` outline with hard `5px 5px 0 #1d1d1f` offset shadow, sharp `0px` rectangular or bold `50%` circular crop (`object-fit: cover`), zero blur shadow.
- **Playful energy:** Keep photography bright and full-color; subtle tilt (`-1.5deg` to `1.5deg`) is allowed on 1 accent photo per slide. Keep perimeter zigzags/shapes outside the photo subject so faces and key details stay unobstructed.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `T1` / `SD4`:** Never use `Inter` or tracked ALL-CAPS `Space Mono` eyebrows.
- **No `K3` / `K4` / `K14`:** Zero glassmorphism, zero colored left-border stripes, zero pastel checkmark circles.
- **No `SD6`:** Reserve `01 / 02 / 03` strictly for actual schedules, steps, or countdowns.
- **No `C9`:** Always verify dark ink `#1d1d1f` on yellow/teal/white cards and deep magenta `#b8295c` for colored text on light grounds.

## Prohibited Elements

- gradients, blur shadows, and glow
- `backdrop-filter` glassmorphism
- low-saturation corporate palettes
- dark-mode grounds
- serif display typography
- faint full-slide technical dot grids (`L10`)
- emoji as structural bullets (`I2`)

## Checklist

- [ ] Are `3-4` vibrant opaque Memphis colors used with crisp `#1d1d1f` outlines?
- [ ] Are `Fredoka` and `Outfit` (or `Noto Sans SC`) used instead of `Inter` and `Space Mono`?
- [ ] Do all colored blocks and accent labels pass WCAG AA contrast (`>= 4.5:1`)?
- [ ] Are perimeter shapes kept clear of primary reading zones?
- [ ] Are gradients, blur shadows, glassmorphism, and left-border stripes absent?
- [ ] Does the slide feel cheerful, kinetic, and genuinely Memphis-inspired?
