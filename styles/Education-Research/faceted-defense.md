# Faceted Defense

## Overview

Generate sharp, authoritative academic defense decks built on a faceted white-and-ice-grey geometric canvas (`#ffffff` / `#edf1f6`), anchored by overlapping deep Prussian-navy (`#0b396e`) and royal-blue (`#155293`) diagonal slabs, bright golden-yellow (`#f7c600`) accent pills and corner triangles, and bold condensed ALL-CAPS display headings (`Oswald`).

## Design Philosophy

- **Architectural faceted geometry:** Replace flat plain borders with crisp layered diagonal polygons in deep Prussian navy (`#0b396e`), medium royal blue (`#155293`), and ultra-subtle ice-grey (`#edf1f6`) facets anchored cleanly to the left or corner edges.
- **Institutional navy + golden-yellow signal:** Pair authoritative university navy (`#0b396e`) with high-visibility golden yellow (`#f7c600`) for presenter pills, overview grids, and corner wedge accents — always using dark navy `#0b396e` ink on yellow (`10.3:1` contrast).
- **Bold condensed defense titles:** Set slide titles in tight, confident ALL-CAPS `Oswald` (`700`) so thesis sections (`ABSTRACT`, `OVERVIEW`, `METHODOLOGY`, `FINDINGS`) project with boardroom-grade clarity.
- **Alternating navy/gold card rhythm:** Organize overviews and research problems into crisp 2×3 pill grids or 3-column vertical cards alternating `#0b396e` navy (`#ffffff` ink) and `#f7c600` gold (`#0b396e` ink).

## Visual Reference

Think of doctoral and master's thesis defenses, university institutional briefings, academic senate proposals, research grant pitches, and formal capstone presentations.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #ffffff;            /* crisp white canvas with subtle flat faceted ice-grey bands (#edf1f6) */
--fg: #1f2937;            /* deep slate body text (14.7:1 on #ffffff) */
--accent: #0b396e;        /* deep Prussian navy slabs, headings & cards (#ffffff text: 11.4:1) */
--accent2: #f7c600;       /* golden yellow subtitle pill, accent cards & corner triangles (#0b396e ink: 10.3:1) */
--muted: #4b5563;         /* neutral slate secondary notes (7.5:1 on #ffffff) */
--panel: #0b396e;         /* deep navy card / callout box fill */
--panel-strong: #f7c600;  /* golden yellow highlight pill & card fill */
--line: #155293;          /* medium royal blue secondary geometric facet */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- white text on `#f7c600` golden yellow (always use `#0b396e` deep navy ink on yellow!)
- generic grey-bordered SaaS cards (`K2`) or reflexive `1px` horizontal divider lines (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Oswald:wght@600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Oswald | 700 (ALL CAPS, `#0b396e`) |
| Golden pill subtitle / metadata | DM Sans | 700 (ALL CAPS, tracked `0.08em`, `#0b396e` on `#f7c600`) |
| Body copy & card text | DM Sans | 500 / 600 |
| Card titles | Oswald | 600 / 700 |

Suggested sizes:

```text
Cover Title:      116-138px (ALL CAPS, Oswald 700, line-height 0.94)
Golden Pill:      24-28px (ALL CAPS, DM Sans 700)
Section Heading:  52-64px (ALL CAPS, Oswald 700)
Body:             22-24px (DM Sans 500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Layered Left Faceted Navy Slabs:** Overlapping angled polygons in `#082e59`, `#0b396e`, and `#155293` anchoring the left third of the cover, accented by a sharp `#f7c600` bottom-left corner triangle and subtle `#edf1f6` diagonal facet planes across the white canvas.
- **Golden-Yellow Accent Pills:** Full-radius (`border-radius: 999px`) `#f7c600` bars with dark navy `#0b396e` uppercase text for presenter lines and overview badges.
- **Corner Geometric Stripes:** Thin diagonal navy-and-yellow corner ribbons tucked cleanly into top-right and bottom-left outer margins on interior slides.

## Layout Rules

- **Cover (`cover-faceted-defense`):** Left layered diagonal navy + yellow geometric block; right-aligned stacked `Oswald` uppercase title, full-width golden-yellow presenter pill, and clean university/date row below.
- **Interior rhythm:** Alternate between left-text + right-photo abstract splits, 2×3 alternating navy/yellow overview pill grids, split intro + bottom navy outcome box, and 3-column alternating navy/yellow problem cards.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated research-context or institutional photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Crisp architectural photo frames:** Frame photography in sharp `border-radius: 8px` rectangles (`object-fit: cover`; `object-position: center 20%` for portraits) paired with a clean corner L-accent in `#0b396e` or `#f7c600` (zero blurred shadow).
- **Logos, university seals & UI screenshots:** Place directly on `#ffffff` (or inside a clean `#edf1f6` box with `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Crisp architectural white + deep Prussian navy + golden yellow — never warm cream editorial or dark terminal.
- **No Soft Facet Blurs:** Keep all geometric polygons flat and razor-sharp (`0px` blur).
- **Contrast Floor:** `#0b396e` on `#ffffff` (`11.4:1`), `#0b396e` on `#f7c600` (`10.3:1`), and `#ffffff` on `#0b396e` (`11.4:1`).

## Checklist

- [ ] Is the canvas crisp white (`#ffffff`) with subtle flat ice-grey (`#edf1f6`) facets and sharp Prussian-navy (`#0b396e`) + golden-yellow (`#f7c600`) corner geometry?
- [ ] Are headlines set in ALL-CAPS `Oswald` (`700`) paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Does every golden-yellow (`#f7c600`) pill or card use dark navy (`#0b396e`) text?
- [ ] Do layered geometric slabs stay completely clear of live `.main-frame` text?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
