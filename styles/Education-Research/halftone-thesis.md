# Halftone Thesis

## Overview

Generate bold, editorial academic defense decks inspired by printed university posters and modern student zines: a cool off-white paper canvas (`#f2f3f5`), monumental condensed deep-navy (`#0d2b52`) ALL-CAPS display typography (`Anton`), a signature tilted steel-blue (`#4b78b0`) ribbon tag overlapping the headline, faded sky-blue (`#b8cce4`) halftone dot-matrix circles, and clean steel-blue rounded bento/card grids.

## Design Philosophy

- **Monumental condensed editorial hierarchy:** Open with towering condensed ALL-CAPS `Anton` display type in deep navy (`#0d2b52`) so titles command the room immediately without needing loud colors or clutter.
- **Tilted overlap ribbon + halftone dots:** Pair the heavy navy typography with one tilted solid steel-blue (`#4b78b0`) rectangular ribbon tag (`-3deg`) and faded pale-blue halftone dot clusters (`#b8cce4`) for crisp print-editorial craft.
- **Clean steel-blue content blocks:** Organize research problems, objectives, and literature reviews inside solid steel-blue (`#4b78b0`) rounded cards (`border-radius: 16px`, crisp `#ffffff` text) paired in alternating bento grids with rounded photography.
- **Restrained academic palette:** Limit the palette strictly to cool off-white (`#f2f3f5`), deep navy (`#0d2b52`), steel blue (`#4b78b0`), and pale halftone blue (`#b8cce4`) — zero rainbow clutter.

## Visual Reference

Think of undergraduate and graduate thesis defenses, capstone presentations, literature-review briefings, social-science research talks, and modern university symposia.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #f2f3f5;            /* cool off-white archival paper canvas */
--fg: #0d2b52;            /* deep navy display titles & primary text (13.6:1 on #f2f3f5) */
--accent: #4b78b0;        /* steel-blue overlap ribbon, pill badges & cards (#ffffff text: 4.7:1) */
--accent2: #b8cce4;       /* pale blue halftone dot-matrix accent */
--muted: #3c4f69;         /* muted slate-navy secondary text (7.8:1 on #f2f3f5) */
--panel: #4b78b0;         /* solid steel-blue rounded card container */
--panel-strong: #0d2b52;  /* deep navy high-emphasis callout block (#ffffff text: 14.5:1) */
--line: #b8cce4;          /* subtle halftone & structural tint */
```

Forbidden:
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- heavy fake paper-crumple overlays that muddy body copy (keep the `#f2f3f5` surface clean and matte)
- reflexive `1px` grey divider lines between stacked items (`SD3`)
- unnecessary browser-chrome fake icons (`Homepage` buttons or fake search bars) — keep metadata minimal and real (`chrome=none` by default)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Anton | 400 (ALL CAPS, monumental condensed impact) |
| Tilted overlap ribbon & pill tags | DM Sans | 700 (`#ffffff` on `#4b78b0`) |
| Body copy & card text | DM Sans | 500 / 600 |
| Card headings | DM Sans | 700 |

Suggested sizes:

```text
Cover Title:      132-164px (ALL CAPS, Anton, line-height 0.9)
Overlap Ribbon:   36-44px (ALL CAPS, DM Sans 700, tilted -3deg)
Section Heading:  56-68px (ALL CAPS, Anton)
Body:             22-24px (DM Sans 500, line-height 1.5)
Card Heading:     24-28px (DM Sans 700)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Halftone Dot-Matrix Clusters:** Graduated circular dot arrays (`#b8cce4`) tucked behind the left and right flanks of cover or section headlines.
- **Tilted Steel-Blue Overlap Ribbon:** Crisp rounded rectangle (`background: #4b78b0`, `border-radius: 12px`, `transform: rotate(-3deg)`) bridging two stacked lines of giant navy `Anton` display text.
- **Checkerboard Bento Grids:** 3-column or 4-column grids pairing solid `#4b78b0` rounded cards (`border-radius: 16px`, zero shadow) with rounded photographic frames.

## Layout Rules

- **Cover (`cover-halftone-thesis`):** Centered monumental 2-line `Anton` navy title bridged by a tilted steel-blue overlap ribbon, backed by flanking pale-blue halftone dot clusters and anchored by clean presenter/date pill badges.
- **Interior rhythm:** Alternate between left-heading + stacked horizontal blue bars, 3-column alternating photo/card bento grids, 2-column bio/context splits, and 4-column literature-review vertical columns.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Even when the user provides no images (unless they explicitly opt out), proactively source 1–2 curated archival, field-research, or campus photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Clean rounded editorial frames:** Frame photography in `border-radius: 16px` rectangles with zero border and zero blurred shadow (optional overlapping 2-photo portrait collage with a crisp `6px solid #f2f3f5` knockout gap). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a `#ffffff` rounded card (`border-radius: 16px`, `16px` padding, `object-fit: contain`) with subtle `1px solid #d5dfec` edge only if needed.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Crisp cool-grey + deep navy + steel blue — never warm cream terracotta or dark console.
- **No `SD4` (Template Chrome):** Omit fake browser search bars and `Homepage` buttons from real decks; use real presenter/date/section pills only when supplied.
- **Contrast Floor:** Use `#446fa6` or `#4b78b0` with bold/semibold `#ffffff` text (`>= 4.7:1`) and `#0d2b52` on `#f2f3f5` (`13.6:1`).

## Checklist

- [ ] Is the canvas clean cool off-white (`#f2f3f5`) with deep navy (`#0d2b52`) condensed `Anton` headings?
- [ ] Does the cover feature the signature tilted steel-blue (`#4b78b0`) overlap ribbon and pale halftone dot clusters?
- [ ] Are body copy and card labels set in `DM Sans` (`>= 22px`) with zero soft drop shadows?
- [ ] Are fake UI chrome buttons omitted (`chrome=none` by default)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
