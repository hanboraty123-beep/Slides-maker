# Bauhaus Geometric

## Overview

Generate architectural, poster-driven slides rooted in 1920s Bauhaus constructivism: primary geometric forms, directional tension, flat opaque color blocks, and crisp modernist typography. Escaping the warm-cream-and-rust AI default, this style uses cool newsprint stone, Bauhaus cobalt, signal ochre, and deep charcoal.

## Design Philosophy

- Build structural momentum along a clear diagonal or modular axis.
- Use only pure geometric primitives: circles, triangles, and sharp rectangles (`0px` radius).
- Create depth exclusively through flat opaque overlap and `z-index` — never through shadow, blur, or gradients.
- Let at least one geometric form bleed off the canvas edge.
- Treat the headline as architectural mass, not a small label floating above boxes.

## Visual Reference

Think of Joost Schmidt and Herbert Bayer Bauhaus exhibition posters, Dessau architectural manuals, or modernist design biennale identities.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 56-72px
```

## Color System

```css
--bg: #efeee9;            /* cool archival newsprint stone — not warm cream */
--ink: #18181a;           /* deep structural charcoal (15.26:1 on #efeee9) */
--accent: #1b4b8a;        /* Bauhaus cobalt blue (7.47:1 with #efeee9 text) */
--accent2: #c98a18;       /* signal ochre — ALWAYS paired with #18181a dark ink (6.02:1), NEVER light text */
--muted: #46484c;         /* WCAG AAA (7.89:1 on #efeee9) */
--rule: rgba(24, 24, 26, 0.22);
```

Contrast & surface-ownership rules:

- **Every text block must own its own opaque background when inverted.** Never place light (`#efeee9`) text over a clipped/diagonal decorative background shape (`.geo-wedge`, `.geo-circle`) that does not cover 100% of the text box — otherwise text becomes invisible against `#efeee9` stone.
- On `#efeee9` stone, `#ffffff` white, or `#c98a18` ochre surfaces, use `#18181a` charcoal ink (`6.02:1`–`15.26:1`).
- Use `#efeee9` light text ONLY inside containers that explicitly set `background: #1b4b8a` (cobalt, `7.47:1`) or `background: #18181a` (charcoal, `15.26:1`).

Use strictly these colors across the deck.

Forbidden:

- warm cream + terracotta/rust/sand (`SD1`)
- gradients, opacity fades, drop shadows, or glow
- pure black `#000`
- rounded corners on non-circular blocks
- pure white `#fff` canvas

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+SC:wght@400;700;900&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| English display title | Bebas Neue | 400 |
| English subtitle & body | DM Sans | 400 / 500 / 700 |
| Structural module tags (when architectural/technical) | JetBrains Mono | 500 / 700 |
| Chinese title | Noto Sans SC | 900 |
| Chinese body | Noto Sans SC | 400 / 700 |

Suggested sizes:

```text
Display Title (EN):   92-136px
Display Title (CN):   48-64px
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

The display title should function as structural architecture. Do not color a single word in the headline just to manufacture emphasis (`SD5`).

### Chinese And English Pairing

- Use `Noto Sans SC` (`900`) for Chinese titles and `Noto Sans SC` (`400` / `700`) for Chinese body copy. Do not stretch or fake condensed proportions on Chinese characters.
- Let English stay in `Bebas Neue` for bold architectural anchors and `JetBrains Mono` for short structural tags or axis markers.
- When bilingual, place Chinese and English in separate directional blocks rather than mixing them in one line.
- Keep Chinese body copy compact and structural, with `1.4-1.5` line-height.

## Background Treatment

### Layer 1: Base

```css
.slide { background: #efeee9; }
```

### Layer 2: Matte Paper Texture

```css
.slide::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  opacity: 0.14;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
}
```

## Geometric Composition Rules

### Basic Shapes & Structural Cuts

```css
.geo-circle { border-radius: 50%; }
.geo-triangle { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }
.geo-rect { border-radius: 0; }
```

### Bleed & Solid Overlap

- Let one structural cobalt or ochre geometric form bleed past the canvas edge.
- Overlap shapes using solid opaque fills and `z-index` only — no blur, no translucent glassmorphism (`K3`).

## Layout Rules

- Build the slide from asymmetric architectural blocks that vary in size to encode importance — never three identical bordered cards (`L2` / `K2`).
- Let headlines bridge structural boundaries cleanly while preserving legibility.
- Place short module tags only where they clarify structure — avoid reflexive ALL-CAPS eyebrows on every block (`SD4`).

## Component Patterns

- Display title: `Bebas Neue` (EN) or `Noto Sans SC 900` (CN) in deep charcoal `#18181a`.
- Structural tag: sharp `0px` rectangle with inverted charcoal/stone or cobalt/stone colors.
- Divider: `2px` solid charcoal rule, horizontal or angled.
- Page number: `JetBrains Mono` `14px` in `#46484c`.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated, non-watermarked architectural or design-object photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Frame:** Strictly geometric crops only — sharp `0px`-radius rectangles or pure `50%` circles (`object-fit: cover`), zero border or crisp `2px solid #18181a`, zero drop shadow, zero blur.
- **Composition:** Anchor photos against opaque cobalt (`#1b4b8a`) or ochre (`#c98a18`) geometric blocks using clean `z-index` overlap; optional high-contrast monochrome (`filter: grayscale(100%) contrast(1.12)`) for archival/editorial subjects, or crisp true color for product/UI visuals (`object-fit: contain` for screenshots/logos).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1`:** Do not revert to warm cream + rust + sand; keep Bauhaus cobalt `#1b4b8a` and ochre `#c98a18` on cool stone `#efeee9`.
- **No `SD6`:** Never number non-sequential geometric blocks with `01 / 02 / 03`.
- **No `K3` / `K4`:** No glassmorphism (`backdrop-filter`), no soft shadows, no colored left-border accent stripes.
- **No `T1`:** Use `DM Sans` + `Bebas Neue`, never `Inter`.

## Prohibited Elements

- rounded corners on rectangular blocks
- organic blobs or wavy lines
- gradients, blur, drop shadow, or glow
- emoji and decorative icons
- centered SaaS hero layouts (`L1`)
- more than four colors

## Checklist

- [ ] Are only cool stone `#efeee9`, charcoal `#18181a`, cobalt `#1b4b8a`, and ochre `#c98a18` used?
- [ ] Does at least one flat geometric element bleed off the canvas edge?
- [ ] Are all rectangular blocks sharp-cornered (`0px` radius)?
- [ ] Are gradients, drop shadows, glassmorphism, and `Inter` absent?
- [ ] Are block sizes asymmetric and proportional to content importance?
- [ ] Does the slide feel architectural and constructivist?
