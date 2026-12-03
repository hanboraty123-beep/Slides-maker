# Risograph Print Aesthetic

## Overview

Generate slides modeled on authentic two-drum Risograph workshop printing. The defining traits are strict two-ink discipline, `2-3px` plate misregistration, `mix-blend-mode: multiply` overprint mixing, halftone texture, and tactile recycled paper.

## Design Philosophy

- Use **strictly two ink colors** plus the paper ground per deck.
- Treat physical print registration shift and overprint overlap as structural design moves, not surface decoration.
- Favor bold workshop energy and asymmetric poster pacing over tidy digital card grids.
- Keep typography unapologetically graphic and print-native — never default SaaS sans (`Inter`).

## Visual Reference

Think of independent art-book fair posters, zine covers, or studio print editions from a two-drum Riso duplicator. Tactile, ink-rich, and workshop-made.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 56-72px
```

## Color System

Choose **one** two-ink pair for the entire deck and never mix pairs across slides (`X1`):

### Pair 1: Fluorescent Crimson-Pink x Deep Teal (Default)

```css
--paper: #f3efe4;
--ink-a: #b8254c;         /* risograph crimson — WCAG AA (5.36:1 on #f3efe4 and with #f3efe4 text) */
--ink-b: #145352;         /* deep teal — primary text ink (7.65:1 on #f3efe4) */
--overprint: #2f2226;     /* multiply overlap tone */
--muted: #3e4a47;         /* WCAG AAA (8.03:1 on #f3efe4) */
```

Contrast rule:

- Use `--ink-b` (`#145352`) or `--ink-a` (`#b8254c`) on `--paper` (`#f3efe4`).
- Use `--paper` (`#f3efe4`) text ONLY on solid `--ink-a` or `--ink-b` blocks — never float light text over halftone or partial overlapping shapes.

### Pair 2: Persimmon x Cobalt

```css
--paper: #f2efe7;
--ink-a: #d9542b;
--ink-b: #1c4587;
--overprint: #3b2a34;
--muted: #3d485c;
```

### Pair 3: Pine x Berry

```css
--paper: #f3efe4;
--ink-a: #8a2458;
--ink-b: #245c44;
--overprint: #35282c;
--muted: #3f4f47;
```

Forbidden:

- more than two ink colors on a deck
- smooth gradients or blur shadows
- pure black `#000`
- serif display typography
- low-contrast pastel text below WCAG AA (`4.5:1`)
- pure white `#fff` canvas

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Courier+Prime:wght@400;700&family=Noto+Sans+SC:wght@400;700;900&family=Work+Sans:wght@400;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English display title | Archivo Black | 400 |
| English body & subhead | Work Sans | 400 / 600 / 700 |
| Ink-stamped data / edition tags | Courier Prime | 400 / 700 |
| Chinese title | Noto Sans SC | 900 |
| Chinese body | Noto Sans SC | 400 / 700 |

Suggested sizes:

```text
Display Title (EN):   64-96px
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

Keep titles bold and graphic in `Archivo Black` or `Noto Sans SC 900`. Use `Courier Prime` only for genuine ink-stamped data tags, dates, or issue metadata — not as reflexive tracked ALL-CAPS eyebrows above every heading (`SD4`).

### Chinese And English Pairing

- Use `Noto Sans SC` (`900`) for Chinese headlines and keep them short, punchy, and block-like.
- Use `Archivo Black` for English poster titles without forcing English all-caps letterspacing onto Chinese lines.
- Keep Chinese body copy in `Noto Sans SC` (`400`) with `1.45-1.55` line-height.
- In bilingual slides, separate scripts by ink layer or spatial block instead of alternating words inside one sentence.

## Background Treatment

### Layer 1: Paper Base

```css
.slide { background: #f3efe4; }
```

### Layer 2: Recycled Paper Texture

```css
.slide::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  opacity: 0.30;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 220px;
}
```

## Core CSS Techniques

### Halftone Fill

```css
.halftone {
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.1' fill='white'/%3E%3C/svg%3E");
  -webkit-mask-size: 3.5px 3.5px;
  mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.1' fill='white'/%3E%3C/svg%3E");
  mask-size: 3.5px 3.5px;
}
```

### Registration Shift

Required: offset secondary ink layers `2-3px` toward the lower right to mimic drum misregistration.

```css
.riso-offset {
  box-shadow: 6px 6px 0 rgba(20, 83, 82, 0.26), -3px -3px 0 rgba(184, 37, 76, 0.20);
}
```

### Overprint

```css
.ink-a-shape { background: var(--ink-a); mix-blend-mode: multiply; }
.ink-b-shape { background: var(--ink-b); mix-blend-mode: multiply; }
```

## Layout Rules

- Let bold ink blocks, overlapping circles, and diagonal bands create asymmetric poster energy.
- Allow decorative ink shapes to bleed off canvas edges while keeping all text inside the safe zone.
- Vary block proportions intentionally — avoid three identical equal-height cards (`L2` / `K2`).
- Keep negative space around `35-45%`.

## Component Patterns

- Display title: `Archivo Black` in `ink-b`, optionally paired with a `2.5px` offset `ink-a` print shadow.
- Data tag: `Courier Prime` inside a sharp `ink-b` stamp block with paper-colored text (`0-2px` radius).
- List bullets: `5x5px` solid `ink-a` squares.
- Divider: `2px` solid `ink-b` rule.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated, non-watermarked editorial or craft photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Sharp `0px` corners, `2px solid var(--ink-b)` outline, subtle registration offset shadow (`5px 5px 0 rgba(184, 37, 76, 0.24)`), `object-fit: cover`.
- **Print integration:** For editorial photography, apply high-contrast monochrome print treatment (`filter: grayscale(100%) contrast(1.15); mix-blend-mode: multiply;`) over `--paper` or a light single-ink wash so photos feel riso-printed rather than glossy digital stock.
- **True-color exceptions:** For user-provided UI screenshots, diagrams, or logos where color carries meaning, keep true colors inside a crisp `--paper` frame with `2px` `--ink-b` border and `object-fit: contain`.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `T1` / `T2`:** Never fall back to `Inter` or `Space Grotesk`.
- **No `K2` / `K3` / `K4`:** Never use glassmorphism (`backdrop-filter`), identical rounded ghost cards, or colored left-border stripes.
- **No `SD6`:** Use `01 / 02 / 03` only for real sequences or print edition numbers, never as filler on unordered points.
- **No `X1`:** Lock one two-ink pair for the entire deck; do not switch ink pairs mid-deck.

## Prohibited Elements

- smooth gradients, blur, and glow
- `backdrop-filter` glassmorphism
- border-radius above `2px` on containers
- more than two ink colors per deck
- serif display typography
- hairline rules under `1.5px`

## Checklist

- [ ] Are strictly two ink colors plus paper used across the entire deck?
- [ ] Is registration shift visible at `2-3px`?
- [ ] Do overlapping ink shapes use `mix-blend-mode: multiply`?
- [ ] Are `Archivo Black` and `Work Sans` used instead of `Inter`?
- [ ] Are gradients, glassmorphism, and identical 3-card grids absent?
- [ ] Does the slide feel workshop-printed rather than digitally templated?
