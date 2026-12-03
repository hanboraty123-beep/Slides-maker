# Obsidian Amber

## Overview

Generate bold, executive dark-mode sales and campaign report decks built on deep obsidian black (`#0d0d0d`), crisp white and bright tangerine-amber (`#ff7a00`) uppercase geometric typography (`Montserrat` 900), sweeping white circular arc dividers, graduated halftone dot matrices, and high-contrast black-and-white architectural photography.

## Design Philosophy

- **Architectural dark report authority:** Anchor every slide in matte obsidian (`#0d0d0d`) paired with stark monochrome architecture photography and one vivid tangerine-amber (`#ff7a00`) signal color for key headline lines, section titles, and data highlights — never generic dark SaaS gradients or blurry glow orbs (`SD2`, `C11`).
- **Sweeping circular arc geometry:** Carve space dynamically with large crisp white quarter-circle and semicircular arcs framing B&W architectural cutouts, accented by clean white halftone dot-matrix clusters.
- **High-contrast data clarity:** Present campaign performance, revenue charts, and customer demographics with stark white bar/area charts and tangerine callout pills directly on `#0d0d0d` so figures read clearly in large boardrooms.
- **Monochrome photo discipline:** Keep all architectural and team photography crisp, high-contrast black-and-white so the tangerine-amber accents command 100% of the chromatic focus.

## Visual Reference

Think of quarterly marketing & sales reports, executive campaign performance reviews, revenue & pipeline briefings, B2B growth decks, and high-contrast corporate pitch decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #0d0d0d;            /* deep matte obsidian canvas */
--fg: #ffffff;            /* crisp white headlines & body text (19.4:1 on #0d0d0d) */
--accent: #ff7a00;        /* vibrant tangerine-amber display & chart highlights (7.5:1 on #0d0d0d) */
--accent2: #d9d9d9;       /* concrete silver-grey secondary graphics */
--muted: #b8b8b8;         /* light neutral grey secondary copy (10.1:1 on #0d0d0d) */
--panel: #181818;         /* elevated dark charcoal card fill */
--panel-strong: #ffffff;  /* crisp white pill badge (#0d0d0d ink: 19.4:1) */
--line: rgba(255,255,255,0.2); /* subtle card outline when needed */
```

Forbidden:
- blurry neon glow orbs or radial bokeh blobs (`C11`)
- purple/blue SaaS gradients or glassmorphism (`K3`)
- monospace hacker-console eyebrows (`SD2`, `SD4`)
- reflexive `1px` grey horizontal divider rules between stacked items (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Montserrat | 900 (ALL CAPS, `#ffffff` + `#ff7a00` stacked lines) |
| Subtitle & pill badge | DM Sans | 600 / 700 |
| Body copy & campaign bullets | DM Sans | 400 / 500 (`>= 22px`, `#e6e6e6`) |
| KPI numbers & chart labels | Montserrat | 800 |

Suggested sizes:

```text
Cover Title:      92-112px (ALL CAPS, Montserrat 900, line-height 0.96)
Section Heading:  52-64px (ALL CAPS, Montserrat 900, #ff7a00)
Subtitle:         26-32px (DM Sans 500)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Sweeping White Circular Arc Dividers:** Oversized crisp `#ffffff` arcs framing B&W architectural cutouts along the bottom of covers or down the center of split slides.
- **Graduated Halftone Dot Matrices:** Clean white circular dot grids fading in dot radius at arc intersections and outer corners.
- **White Pill Callout Badges:** Rounded `#ffffff` pills (`#0d0d0d` text) paired with a circular `#ff7a00` arrow dot for key report themes.

## Layout Rules

- **Cover (`cover-obsidian-amber`):** Dark B&W architectural backdrop (`opacity: 0.22`), centered stacked 2-line white/tangerine `Montserrat 900` title, clean subtitle, white pill callout, and a sweeping bottom white arc framing a crisp B&W building cutout + halftone dot clusters.
- **Interior rhythm:** Alternate between rounded-rect B&W photo + orange-heading splits, 3-column campaign performance strips, curved-arc splits, stark white ascending bar charts, and 3-column monochrome team grids.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 architectural, urban, or executive monochrome photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked architectural, urban, or executive portrait photography from the internet (saved locally in `./outputs/html/assets/`).
- **High-contrast monochrome crops:** Apply crisp `filter: grayscale(100%) contrast(1.16)` to all architectural and team photography (`object-fit: cover`; `object-position: center 20%` for portraits), framed in either curved arc cutouts or `border-radius: 16px` dark-matted cards with zero blur shadow.
- **Logos & UI screenshots:** Place inside `#181818` (light logos) or `#ffffff` (dark logos) rounded cards (`16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Replace photo panels with crisp white geometric bar/area charts and oversized `#ff7a00` KPI slabs.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` / `C11`:** Strictly matte obsidian + monochrome architecture + crisp tangerine-amber — zero neon glow blur, zero monospace eyebrows.
- **Contrast Floor:** `#ffffff` (`19.4:1`) and `#ff7a00` (`7.5:1`) on `#0d0d0d` both pass WCAG AAA/AA cleanly.

## Checklist

- [ ] Is the canvas deep obsidian (`#0d0d0d`) with crisp white and tangerine-amber (`#ff7a00`) highlights?
- [ ] Are headlines set in ALL-CAPS `Montserrat` (`900`) paired with `DM Sans` body copy (`>= 22px`)?
- [ ] Are photos graded crisp high-contrast monochrome (using real high-quality internet photos when user supplies none)?
- [ ] Do sweeping white arcs and halftone dots stay crisp with zero soft blur?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
