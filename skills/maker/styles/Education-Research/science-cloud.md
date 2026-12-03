# Science Cloud

## Overview

Generate lively, modern science-fair and STEM research decks built on a deep slate-navy canvas (`#243854`) anchored by undulating pale ice-blue cloud horizons (`#e1ebf2`), heavy geometric white display headlines (`Montserrat` 900), golden-yellow (`#f6c945`) presenter pills, and friendly flat/stippled lab motifs (Erlenmeyer flasks, lightbulb, ball-and-stick molecules, gears, and sky-blue/coral/teal accents).

## Design Philosophy

- **Navy sky + undulating ice-blue cloud horizon:** Divide space organically between deep slate navy (`#243854` with subtle tonal wave ribbons `#2d4566`) and soft ice-blue cloud silhouettes (`#e1ebf2`) so slides feel curious, modern, and clearly sectioned without rigid boxes.
- **Heavy geometric clarity:** Set titles in bold, friendly geometric sans (`Montserrat` 800/900) paired with clean `DM Sans` body text (`>= 22px`), using golden yellow (`#f6c945`) pills with dark-navy `#1d2b44` text for key labels and presenter credits.
- **Four-hue science-lab palette:** Balance deep slate navy (`#243854`) with golden yellow (`#f6c945`), coral-orange (`#e6754b`), cerulean sky blue (`#52b2df`), and deep teal (`#1f8a8c`) across flat vector lab props.
- **Organic alternating split layouts:** Shift the pale ice-blue cloud zone across slides (bottom horizon on cover, right cloud on intro, diagonal split on methodology) for natural visual rhythm.

## Visual Reference

Think of science-fair presentations, biology/chemistry/physics student research projects, STEM outreach talks, environmental science briefings, and innovation lab showcases.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #243854;            /* deep slate-navy science canvas (subtle tonal wave: #2d4566) */
--fg: #ffffff;            /* crisp white headlines & body on navy (11.7:1 on #243854) */
--accent: #f6c945;        /* golden-yellow presenter pills & bulb accents (#1d2b44 ink: 10.6:1) */
--accent2: #52b2df;       /* cerulean sky-blue gears & accents */
--muted: #cfe0ee;         /* soft ice-blue secondary notes on navy (8.4:1 on #243854) */
--panel: #e1ebf2;         /* pale ice-blue organic cloud zone (#1d2b44 ink: 11.9:1) */
--panel-strong: #f6c945;  /* golden-yellow highlight pill */
--line: #1f8a8c;          /* deep teal dashed wave & molecule connectors */
```

Supporting science accents:
- Coral-orange `#e6754b` (flask liquid & molecule nodes)
- Deep teal `#1f8a8c` (molecule rods & dashed curves)
- Dark navy ink `#1d2b44` (all text on `#f6c945` yellow and `#e1ebf2` pale cloud zones)

Forbidden:
- blurred neon glow orbs (`C11`) — keep lightbulb auras crisp dotted/stippled rings or flat rays
- dark-console monospace eyebrows (`SD2`, `SD4`)
- glassmorphism (`K3`) or identical grey-bordered SaaS card grids (`K2`)
- reflexive `1px` horizontal divider lines (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Montserrat | 900 (Title Case or Sentence case, tight `-0.02em`) |
| Golden pill subtitle / presenter tag | DM Sans | 700 (`#1d2b44` on `#f6c945`) |
| Body copy & bullet lists | DM Sans | 500 / 600 |
| Cloud-zone callouts | Montserrat | 700 (`#1d2b44` on `#e1ebf2`) |

Suggested sizes:

```text
Cover Title:      92-112px (Montserrat 900, line-height 0.98)
Section Heading:  48-60px (Montserrat 800)
Yellow Pill:      26-30px (DM Sans 700, border-radius: 16px)
Body:             22-24px (DM Sans 500/600, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Undulating Ice-Blue Cloud Horizon:** Layered multi-arc pale ice-blue (`#e1ebf2`) cloud bank along the bottom or right edge of the deep slate-navy canvas.
- **Flat Lab Vector Ensemble:** Crisp inline SVG Erlenmeyer flask with coral-orange (`#e6754b`) liquid & bubbles, golden lightbulb (`#f6c945`) with dotted sunburst ring, cerulean 6-tooth gear (`#52b2df`), and teal/coral/gold ball-and-stick molecules.
- **Tonal Navy Wave Ribbons & Dashed Curves:** Subtle `#2d4566` organic background waves paired with crisp `#1f8a8c` dashed strokes and coral/yellow perimeter squiggles.

## Layout Rules

- **Cover (`cover-science-cloud`):** Centered heavy white `Montserrat` title + golden-yellow rounded presenter pill above a full-width bottom pale ice-blue cloud horizon carrying the flat science-lab illustrations.
- **Interior rhythm:** Alternate between left-navy-text / right-cloud splits, 2-column objectives on open slate navy, diagonal navy-vs-cloud methodology spreads, and top-navy / bottom-cloud data discussions.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Moderate:** Even when the user provides no images (unless they explicitly opt out), proactively source 2–3 real science, microscopy, or nature/lab photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Soft-rounded cloud-matted frames (lab photos / charts):** Frame photographs inside `border-radius: 24px` containers with a crisp `6px solid #e1ebf2` ice-blue mat (zero blurred drop shadow). Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Crisp, bright full-color lab/research photography; avoid dark muddy tints.
- **Logos & UI screenshots:** Place inside a clean `#ffffff` or `#e1ebf2` rounded container (`border-radius: 20px`, `16px` padding, `object-fit: contain`).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `C11` Glow Blobs:** Never render soft blurred radial gradients behind icons — use crisp dotted rings or solid flat geometry.
- **No `SD2` / `SD4`:** Keep the slate navy warm, friendly, and educational — never dark terminal monospace or `A · B · C` chrome.
- **Surface-Matched Ink:** Always use `#ffffff` on `#243854` navy and `#1d2b44` on `#e1ebf2` clouds / `#f6c945` yellow pills (`>= 10:1` contrast).

## Checklist

- [ ] Is the canvas deep slate navy (`#243854`) paired with undulating pale ice-blue (`#e1ebf2`) cloud zones?
- [ ] Are headlines set in `Montserrat` (`800–900`) paired with `DM Sans` body copy (`>= 22px`) and golden-yellow (`#f6c945`) pills?
- [ ] Are science motifs crisp flat vectors with zero blurry glow orbs?
- [ ] Does ink color switch cleanly between `#ffffff` (on navy) and `#1d2b44` (on clouds/yellow)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
