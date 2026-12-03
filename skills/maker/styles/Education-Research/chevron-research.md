# Chevron Research

## Overview

Generate clean, crisp institutional research decks built on a pure white canvas (`#ffffff`) framed by symmetrical diagonal royal-blue corner wedges (`#0e59a8`), nested sky-blue corner chevron lines (`#c6d8ec`), warm burnt-orange rotated diamonds (`#e87131`) overlapped by neat blue dot matrices, and high-contrast light-plus-extra-bold `Poppins` geometric typography in deep navy (`#0a2a52`).

## Design Philosophy

- **Open institutional whitespace:** Leave the central 75% of the pure white (`#ffffff`) slide completely unobstructed so abstracts, research questions, tables, and data arguments breathe with textbook clarity.
- **Symmetrical corner geometry:** Anchor all visual identity in opposing corner brackets — diagonal royal-blue wedges (`#0e59a8`), thin nested sky-blue chevron strokes (`#c6d8ec`), burnt-orange diamonds (`#e87131`), and tidy `4×6` blue dot matrices — strictly outside `.main-frame`.
- **Dramatic weight contrast:** Pair thin/light mixed-case `Poppins` (`300`) directly above extra-bold ALL-CAPS `Poppins` (`800`) in deep navy (`#0a2a52`) to create crisp typographic hierarchy without extra fonts or boxes.
- **Zero card-kit clutter:** Present abstracts, overviews, and findings directly on open white space using strong typography, clean two-column alignment, and sparse burnt-orange (`#e87131`) highlights.

## Visual Reference

Think of engineering & STEM research proposals, university capstone reports, institutional policy studies, formal thesis abstracts, and clean conference briefings.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 112px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #ffffff;            /* crisp pure white academic canvas */
--fg: #0a2a52;            /* deep navy headlines & primary copy (14.7:1 on #ffffff) */
--accent: #0e59a8;        /* royal blue diagonal corner wedges & dot matrices (6.9:1 on #ffffff) */
--accent2: #e87131;       /* burnt-orange corner diamonds & key highlight callouts */
--muted: #465b75;         /* slate-navy secondary captions (6.8:1 on #ffffff) */
--panel: #f4f7fb;         /* very light ice-blue subtle tint block (when needed) */
--panel-strong: #0e59a8;  /* royal blue highlight block (#ffffff text: 6.9:1) */
--line: #c6d8ec;          /* nested sky-blue chevron lines & table rules */
```

Forbidden:
- gradients, glassmorphism, or blurred drop shadows (`K3`)
- wrapping every bullet or paragraph in grey-bordered SaaS boxes (`K2`)
- reflexive `1px` horizontal divider rules between stacked agenda items (`SD3`)
- corner wedges intruding into `.main-frame` live text

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;800&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display lead line (light) | Poppins | 300 (Title Case, `#0a2a52`) |
| Display main line & section headings | Poppins | 800 (ALL CAPS, `#0a2a52`) |
| Presenter / subtitle | Poppins | 400 / 500 |
| Body copy & structured lists | Poppins | 400 / 500 |

Suggested sizes:

```text
Cover Lead:       72-86px (Poppins 300, Title Case)
Cover Main:       118-138px (ALL CAPS, Poppins 800, line-height 0.94)
Section Heading:  46-56px (ALL CAPS, Poppins 800)
Subtitle:         28-34px (Poppins 400)
Body:             22-24px (Poppins 400/500, line-height 1.55)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Diagonal Royal-Blue Corner Wedges:** Sharp angled `#0e59a8` polygons framing the top-left and bottom-right outer edges.
- **Nested Sky-Blue Chevron Linework:** 4 parallel thin `2px` `#c6d8ec` angular lines layered cleanly over the diagonal wedges.
- **Burnt-Orange Diamonds + Dot Grids:** Rotated `#e87131` diamond accents in the bottom-left and top-right corners overlapped by crisp `#0e59a8` `4×6` dot matrices.

## Layout Rules

- **Cover (`cover-chevron-research`):** Centered light-over-extra-bold `Poppins` title (`Research` / `PROJECT`) + clean presenter line floating inside the symmetrical corner frame.
- **Interior rhythm:** Alternate between 2-column open-space bulleted overviews, centered single-column abstracts, asymmetric text + chart/data splits, and clean 3-column findings without heavy boxes.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 institutional, engineering, or field-study photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Sharp architectural frames (research photos / lab imagery):** Use crisp `border-radius: 4px` (or `0px`) containers with zero drop shadow and an optional `4px` `#0e59a8` or `#e87131` bottom accent bar. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Charts, diagrams & UI screenshots:** Place directly on the `#ffffff` canvas (or on `#f4f7fb` with `16px` padding, `object-fit: contain`) so scientific graphics stay razor-clean.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Pure white + institutional royal blue + burnt orange — never warm cream serif or dark console.
- **No `K2` Card Kits:** Let academic copy breathe directly on white space rather than boxing every paragraph.
- **No `SD3` / `SD4`:** Keep lists clean with spacing and bold lead-ins, never hairline dividers or tracked ALL-CAPS monospace eyebrows.
- **Safe-Zone Discipline:** Keep corner wedges and diamonds strictly outside `x = 112px..1488px`, `y = 108px..804px`.

## Checklist

- [ ] Is the canvas pure white (`#ffffff`) with symmetrical royal-blue wedges, sky-blue chevrons, and orange diamond + dot-grid corners?
- [ ] Do titles pair light `Poppins` (`300`) with extra-bold ALL-CAPS `Poppins` (`800`) in deep navy (`#0a2a52`)?
- [ ] Do all corner geometric accents stay completely clear of live `.main-frame` text?
- [ ] Are body paragraphs `>= 22px` with generous open whitespace and zero generic grey SaaS cards?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
