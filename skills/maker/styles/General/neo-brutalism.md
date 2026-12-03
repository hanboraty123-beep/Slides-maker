# Neo-Brutalism and Raw Digital

## Overview

Generate bold, high-contrast slides with neo-brutalist conviction: thick near-black outlines, flat saturated color blocks, zero-blur offset shadows, and direct, opinionated typography. Escaping the overused `Space Grotesk` + `Inter` indie-startup cluster (`T2` / `T1`), this style pairs `Bricolage Grotesque` with `Public Sans`.

## Design Philosophy

- Choose structural rawness and unapologetic clarity over soft digital polish.
- Let `3px` near-black borders and hard `0px`-blur offset shadows define spatial planes.
- Pair high-contrast signal colors deliberately (signal yellow, vermilion-red, cobalt) so every block passes legibility checks at projection distance.
- Break symmetry on purpose: vary block sizes by importance instead of stamping three identical feature cards (`L2`).

## Visual Reference

Think of punk gig posters, independent zine flyers, or raw utility-first web manifestos that break polite corporate grids intentionally.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 48-68px
```

## Color System

```css
--bg: #f4f1e4;            /* raw newsprint stock */
--ink: #141414;           /* heavy ink black (16.27:1 on #f4f1e4) */
--highlight: #f7d633;     /* signal yellow — ALWAYS paired with #141414 ink (12.83:1) */
--accent: #c9332b;        /* punchy editorial vermilion (5.26:1 with #ffffff text) */
--accent2: #1f5cc0;       /* bold cobalt blue (6.27:1 with #ffffff text) */
--muted: #2c2c2c;         /* WCAG AAA (12.4:1 on #f4f1e4) */
--line: #141414;
```

Rules:

- Every primary block gets a `3px` solid `#141414` border and a hard blur-free shadow (`6px 6px 0 #141414`).
- Keep text contrast strictly above WCAG AA (`>= 4.5:1`): use `#141414` ink on yellow (`#f7d633`), white (`#ffffff`), and newsprint (`#f4f1e4`) blocks; use `#ffffff` text on vermilion (`#c9332b`) and cobalt (`#1f5cc0`) blocks; use `#f7d633` or `#ffffff` on `#141414` ink blocks.
- Overlap blocks with stacking order (`z-index`), never translucent layers or blend modes.

Forbidden:

- gradients, blur shadows, glow, or `backdrop-filter` glassmorphism (`K3`)
- pastel or low-saturation palettes
- `Space Grotesk` or `Inter` defaults (`T1` / `T2`)
- rounded pill badges (`K5`) or soft `rounded-2xl` SaaS cards (`K2`)

Pure white `#fff` is allowed for crisp high-contrast content panels.

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=IBM+Plex+Mono:wght@500;700&family=Noto+Sans+SC:wght@400;700;900&family=Public+Sans:wght@400;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English display title | Bricolage Grotesque | 700 / 800 |
| English body & subhead | Public Sans | 400 / 600 / 700 |
| Sticker labels & code tags | IBM Plex Mono | 500 / 700 |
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

Keep titles heavy and declarative in `Bricolage Grotesque` or `Noto Sans SC 900`. Do not slap `→` arrows onto every label or CTA (`CP3`).

### Chinese And English Pairing

- Use `Noto Sans SC` (`900` / `700` / `400`) for Chinese titles and body copy; keep phrasing short, punchy, and direct.
- Let English live in `Bricolage Grotesque` for loud display anchors and `IBM Plex Mono` for stamped tags.
- Give Chinese and English their own bounded blocks when both need emphasis, rather than mixing scripts inside a single sticker.

## Background Treatment

### Layer 1: Base

```css
.slide { background: #f4f1e4; }
```

### Layer 2: Subtle Newsprint Grain

```css
.slide::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  opacity: 0.07;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
}
```

## Core CSS Techniques

### Thick Outline & Zero-Blur Hard Shadow

```css
.brutal-box {
  border: 3px solid #141414;
  background: var(--highlight);
  box-shadow: 6px 6px 0 #141414;
}
```

Blur radius must always remain `0`.

### Controlled Tilt

Use subtle rotation (`-1.5deg` to `1.5deg`) on at most `1-2` accent stickers per slide so body text stays effortlessly readable.

## Layout Rules

- Keep reading order unmistakable even when blocks overlap or stack.
- Size blocks asymmetrically to reflect content hierarchy (e.g., one dominant thesis slab + two compact counter-blocks), never three identical equal-height cards (`L2`).
- Use heavy `3px` solid `#141414` rules as structural dividers.
- Keep negative space around `25-35%`.

## Component Patterns

- Tag / badge: sharp-cornered colored block (`0-2px` radius), `3px` border, `IBM Plex Mono Bold` — use sparingly, never status-chip soup (`K12`).
- Lists: `6x6px` solid `#141414` square bullets.
- Data slab: large opaque color block with `3px` border, hard shadow, and bold `Bricolage Grotesque` numeral.
- Quote block: solid `#f7d633` yellow slab with `3px` full perimeter border — never a colored left-border stripe (`K4`).

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated, non-watermarked high-contrast street, product, or editorial photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Sharp `0px` corners, heavy `3px solid #141414` border, blur-free hard offset shadow (`6px 6px 0 #141414`), `object-fit: cover` (or `object-fit: contain` on `#ffffff` for UI screenshots/logos).
- **Caption & color:** Keep photography crisp and high-contrast (`contrast(1.06)`); if a caption is needed, attach a flush solid `#f7d633` yellow or `#141414` ink strip along the bottom inside the `3px` frame. Never use rounded corners or soft drop shadows.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `T1` / `T2`:** Never use `Space Grotesk` or `Inter`.
- **No `K2` / `K3` / `K4`:** No `rounded-2xl` soft-shadow cards, no glassmorphism, no colored left-border accent stripes.
- **No `K12`:** Limit sticker tags to 1–2 meaningful anchors per slide; avoid decorative "New / Pro / Beta" chip clutter.
- **No `C9`:** Always verify contrast on colored slabs (`#141414` on yellow/white; crisp high-contrast ink on red/cobalt).

## Prohibited Elements

- gradients and blurred shadows
- `backdrop-filter` glassmorphism
- border-radius above `4px`
- thin rules under `2px`
- serif display fonts
- low-saturation muted palettes
- decorative Lucide icons inside tinted rounded squares (`K6`)

## Checklist

- [ ] Do all primary blocks have `3px` solid `#141414` borders and blur-free hard shadows?
- [ ] Are `Bricolage Grotesque` and `Public Sans` used instead of `Space Grotesk` and `Inter`?
- [ ] Do all text/background combinations meet WCAG AA contrast (`>= 4.5:1`)?
- [ ] Are block proportions asymmetric rather than three identical cards?
- [ ] Are gradients, blur, glassmorphism, and pill badges absent?
- [ ] Is the base `#f4f1e4` in `paper` mode (or `#ffffff` in `white` mode)?
- [ ] Does the slide feel raw, confrontational, and structurally intentional?
