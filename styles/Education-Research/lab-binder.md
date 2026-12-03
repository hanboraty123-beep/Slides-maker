# Lab Binder

## Overview

Generate crisp, structured student and lab research decks inspired by perforated spiral-notebook sheets and illustrated science manuals: an off-white canvas (`#fafbfd`) with subtle cool-grey background waves (`#eaeff3`), muted steel-blue (`#46778e`) perforated binder cards featuring circular punch holes along the top or side edge, chunky white rounded display type (`Fredoka` 700), and deep-teal (`#16465b`) outlined lab icons backed by pastel mint-aqua (`#bee6dc`) halos with coral-pink (`#f26b7a`) and golden-yellow (`#f7c643`) accents.

## Design Philosophy

- **Perforated steel-blue binder sheets:** Make the signature structural unit a muted steel-blue (`#46778e`) notebook sheet perforated with crisp circular punch holes along its top or side edge — tilted subtly on the cover and clean/orthogonal on interior content slides.
- **Offset mint-halo outlined icons:** Pair thick `3.5px` deep-teal (`#16465b`) monoline lab illustrations (magnifying glass, beaker, pie-chart clipboard, molecule nodes) with soft offset circular mint-aqua (`#bee6dc`) fills and tiny coral/gold pops.
- **High-contrast dual-surface readability:** Use pure white (`#ffffff`) text inside steel-blue (`#46778e`) binder cards (`5.0:1+`) and deep teal-navy (`#16465b`) text directly on the `#fafbfd` off-white page (`10.2:1`).
- **Modular academic layouts:** Rotate naturally between 50/50 split binder-sheet + icon spreads, full-width top binder bands, 2-column experiment sheets, and 3-column key-findings cards.

## Visual Reference

Think of lab reports, undergraduate research projects, science & methodology presentations, biology/chemistry study guides, and clean illustrated classroom decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #fafbfd;            /* crisp off-white canvas with soft cool-grey organic waves (#eaeff3) */
--fg: #16465b;            /* deep teal-navy headings, body text & icon outlines (10.2:1 on #fafbfd) */
--accent: #46778e;        /* muted steel-blue perforated notebook sheet fill (#ffffff text: 5.0:1) */
--accent2: #f26b7a;       /* coral-pink molecule & flame accent */
--muted: #426475;         /* slate-teal secondary copy (6.2:1 on #fafbfd) */
--panel: #46778e;         /* steel-blue perforated binder sheet container */
--panel-strong: #bee6dc;  /* pastel mint-aqua icon halo & highlight fill (#16465b ink: 7.9:1) */
--line: #16465b;          /* 3px–3.5px deep teal-navy icon outline */
```

Supporting accents:
- Golden yellow `#f7c643` (molecule & badge pops)
- Soft cool-grey wave `#eaeff3`

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- dark-mode backgrounds (`SD2`) or warm terracotta serif editorial styling (`SD1`)
- generic thin grey SaaS card borders (`K2`) or reflexive `1px` horizontal divider lines (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & binder heading | Fredoka | 700 (ALL CAPS, chunky rounded clarity) |
| Presenter / subheading | Plus Jakarta Sans | 700 |
| Body copy & bullet points | Plus Jakarta Sans | 500 / 600 |
| Card tags & labels | Fredoka | 600 |

Suggested sizes:

```text
Cover Title:      86-104px (ALL CAPS, Fredoka 700, line-height 0.98)
Section Heading:  46-58px (ALL CAPS, Fredoka 700)
Subtitle:         26-32px (Plus Jakarta Sans 700)
Body:             22-24px (Plus Jakarta Sans 500/600, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Perforated Spiral-Notebook Sheet:** Rectangular muted steel-blue (`#46778e`) panel with evenly spaced circular `#fafbfd` punch holes and short vertical notch slits along the top (or side) edge.
- **Mint-Halo Outlined Lab Vectors:** Crisp `#16465b` `3.5px`-stroked inline SVG magnifying glass, clipboard with pie chart, beaker, and coral/mint/gold molecule cluster backed by offset `#bee6dc` mint-aqua circles.
- **Soft Cool-Grey Organic Waves:** Very low-contrast `#eaeff3` curved background ribbons behind the off-white canvas.

## Layout Rules

- **Cover (`cover-lab-binder`):** Slightly tilted (`-4deg`) central steel-blue perforated binder sheet holding the white `Fredoka` ALL-CAPS title and presenter line, framed in all four corners by oversized mint-halo lab illustrations.
- **Interior rhythm:** Alternate between 50/50 vertical binder-sheet + icon splits, top full-width binder bands above an icon strip, 2-column experiment sheets, and 3-column vertical findings cards.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 real laboratory, experiment, or specimen photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Binder-framed lab photos:** Place photographs inside crisp `border-radius: 16px` frames with a `3px solid #16465b` deep-teal outline and an offset `8px 8px 0 #bee6dc` mint-aqua flat backing (zero blur). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a crisp `#ffffff` card (`3px solid #16465b`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Stay crisp off-white + steel-blue + mint-aqua — never warm cream terracotta or dark console.
- **No `SD3` / `SD4`:** Separate sections using perforated binder sheets and open `#fafbfd` whitespace — never hairline dividers or tracked mono eyebrows.
- **Contrast Floor:** Keep `#ffffff` on `#46778e` (`5.0:1`, use bold/semibold `>= 22px` or darken to `#3c687d` for smaller labels) and `#16465b` on `#fafbfd` / `#bee6dc` (`>= 7.9:1`).

## Checklist

- [ ] Is the canvas off-white (`#fafbfd`) with muted steel-blue (`#46778e`) perforated binder sheets?
- [ ] Are headlines set in ALL-CAPS `Fredoka` (`700`) paired with `Plus Jakarta Sans` body copy (`>= 22px`)?
- [ ] Do outlined lab icons use deep teal (`#16465b`) strokes over pastel mint-aqua (`#bee6dc`) halos?
- [ ] Are all shadows flat or omitted (zero soft blurred drop shadows)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
