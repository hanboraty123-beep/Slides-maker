# Torn Cerulean

## Overview

Generate tactile, sunlit paper-collage creative decks built on crisp white (`#ffffff`) and soft powder-blue (`#d6e2f5`) torn-paper sheets, cerulean (`#3a9bdc`) and deep navy (`#154372`) ripped-edge mountain silhouettes along the bottom corners, translucent sky-blue painted brushstroke rings, 4-point paper-cut stars, bold condensed navy display type (`Oswald` / `Fredoka`), and circular photos matted inside ragged off-white torn-paper borders.

## Design Philosophy

- **Monochromatic blue paper-craft warmth:** Build a serene, tactile collage world exclusively from white (`#ffffff`) and four distinct shades of blue — powder blue (`#d6e2f5`), cerulean (`#3a9bdc`), muted denim (`#4a7094`), and deep navy (`#154372`) — so decks feel handcrafted, curated, and calm.
- **Ripped-edge paper layering:** Use crisp jagged SVG torn-paper edges on powder-blue content sheets, bottom mountain silhouettes, and circular photo mats so slides look physically cut and assembled on a studio desk.
- **Painterly corner accents:** Balance structured editorial paragraphs with organic sky-blue (`#3a9bdc`) brushstroke "O" rings and 4-point denim paper-cut sparkles tucked cleanly into outer corners.
- **Circular torn-paper photo focal points:** Frame photography inside crisp circles backed by an irregular torn-white paper halo (`14px–18px` wider than the photo) for an unmistakable editorial signature.

## Visual Reference

Think of creative project kickoffs, editorial art-direction proposals, publishing & book-design decks, design-thinking showcases, and tactile studio storytelling.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #ffffff;            /* crisp white base behind torn powder-blue paper sheets */
--fg: #154372;            /* deep navy display titles & body copy (9.8:1 on #ffffff, 7.6:1 on #d6e2f5) */
--accent: #3a9bdc;        /* cerulean sky-blue torn peaks & painted brush rings */
--accent2: #4a7094;       /* muted denim tape strips & 4-point paper stars */
--muted: #3d5d80;         /* slate-navy secondary captions (5.8:1 on #d6e2f5) */
--panel: #d6e2f5;         /* soft powder-blue torn paper sheet fill */
--panel-strong: #154372;  /* deep navy corner peak & high-emphasis badge (#ffffff ink: 9.8:1) */
--line: #4a7094;          /* muted denim accent stroke */
```

Forbidden:
- gradients, neon accents, or dark-mode console styling (`SD2`, `C11`)
- generic grey-bordered SaaS cards (`K2`) or soft blurred drop shadows (`K3`)
- reflexive `1px` horizontal divider lines (`SD3`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fredoka:wght@600;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Display title & section heading | Fredoka | 700 (ALL CAPS on cover, Title Case on interior, `#154372`) |
| Subtitle / editorial lead | Fredoka | 600 (`#154372`) |
| Body copy & project notes | DM Sans | 500 (`>= 22px`, `#154372`) |
| Labels & captions | DM Sans | 700 |

Suggested sizes:

```text
Cover Title:      104-124px (ALL CAPS, Fredoka 700, line-height 0.96, letter-spacing 0.03em)
Section Heading:  50-62px (Fredoka 700)
Subtitle:         30-36px (Fredoka 600)
Body:             22-24px (DM Sans 500, line-height 1.55)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Torn Powder-Blue Paper Sheets:** Full-bleed or slightly inset `#d6e2f5` polygons with crisp irregular hand-torn edges resting over `#ffffff`.
- **Ripped Cerulean & Navy Paper Peaks:** Layered jagged `#3a9bdc` and `#154372` torn-paper silhouettes anchored along the bottom and corner edges.
- **Painted Sky-Blue Brush Rings & Paper Stars:** Thick organic `#3a9bdc` stroke rings (`opacity: 0.65`) and 4-point `#4a7094` paper-cut stars tucked into opposite corners.

## Layout Rules

- **Cover (`cover-torn-cerulean`):** Powder-blue torn paper sheet over white, centered bold navy `Fredoka` ALL-CAPS title + subtitle, cerulean/navy torn peaks along the bottom, painted brush rings bottom-left, denim tape top-left, and 4-point paper stars top-right.
- **Interior rhythm:** Alternate between left-text + right circular torn-matted photo splits, right-text + left circular photo splits, centered powder-blue paper concept sheets, and clean typographic section dividers.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 creative studio, notebook, or tactile editorial photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked creative, studio, notebook, or editorial photography from the internet (saved locally in `./outputs/html/assets/`).
- **Circular torn-paper matted cutouts:** Crop photographs into clean circles (`border-radius: 50%`, `object-fit: cover`; `object-position: center 20%` for portraits) centered over a jagged off-white (`#ffffff`) torn-paper SVG backing (`16px` wider than the circle, zero blurred drop shadow).
- **Logos & UI screenshots:** Place inside a crisp `#ffffff` torn-edge paper card (`16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Replace circular photo slots with bold `#154372` circular stat badges or `#3a9bdc` painted-ring callouts.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` / `SD2`:** Crisp white + four-tone denim/cerulean/navy paper collage — never warm cream terracotta or dark console.
- **No Fake Drop-Shadow Blurs:** Paper layers separate via crisp contrast between `#ffffff`, `#d6e2f5`, `#3a9bdc`, and `#154372`, never muddy blurred shadows.
- **Contrast Floor:** `#154372` on `#d6e2f5` (`7.6:1`) and `#154372` on `#ffffff` (`9.8:1`).

## Checklist

- [ ] Is the palette strictly crisp white (`#ffffff`) + powder blue (`#d6e2f5`), cerulean (`#3a9bdc`), denim (`#4a7094`), and deep navy (`#154372`)?
- [ ] Do paper sheets and bottom peaks use crisp irregular torn-paper edges?
- [ ] Are headlines set in `Fredoka` (`700`) paired with `DM Sans` body copy (`>= 22px`) in `#154372`?
- [ ] Are photos framed in circular torn-white paper mats (using real high-quality internet photos when user supplies none)?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
