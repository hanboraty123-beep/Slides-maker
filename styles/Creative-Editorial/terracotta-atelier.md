# Terracotta Atelier

## Overview

Generate warm, architectural studio briefs inspired by interior-design monographs and modern craft studios: a warm cream paper canvas (`#efe5d5`), bold wide rust-terracotta (`#b6331a`) uppercase geometric display (`Montserrat` 900), deep forest-green (`#1c4e35`) architectural line-art & color-block panels, stepped architectural block cutouts, and crisp sharp-cornered editorial photography.

## Design Philosophy

- **Dual-accent architectural balance (Anti-`SD1`):** Unlike generic cream-and-terracotta AI decks, this style anchors warm cream (`#efe5d5`) with **wide extra-bold geometric sans** (`Montserrat` 900, not high-contrast serif display) paired with **deep forest green** (`#1c4e35`) as an equal structural partner alongside rust-terracotta (`#b6331a`).
- **Stepped architectural cutouts:** Use crisp `0px`-radius stepped geometric silhouettes (resembling architectural floorplans or modular blocks) to anchor covers, 60/40 color-blocked splits, and agenda footers.
- **Matted editorial photography:** Frame sunlit interior, studio, or brand photography in sharp `0px`-radius rectangles set inside generous cream margins (horizontal 4-photo strips, 2×2 deliverable collages, or inline editorial insets).
- **Alternating surface cadence:** Rotate cleanly across cream (`#efe5d5`), full-bleed terracotta (`#b6331a`), and 60/40 terracotta-plus-forest-green splits so multi-slide briefs feel paced like a printed studio dossier.

## Visual Reference

Think of interior-design studio briefs, architectural brand books, craft/lifestyle agency proposals, hospitality concepts, and tactile editorial presentations.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #efe5d5;            /* warm cream studio paper canvas */
--fg: #1c4e35;            /* deep forest-green body copy & architectural linework (8.1:1 on #efe5d5) */
--accent: #b6331a;        /* rust-terracotta display titles & full-bleed split panels (5.3:1 on #efe5d5) */
--accent2: #1c4e35;       /* deep forest-green companion split panels (#f5efe6 text: 8.6:1) */
--muted: #5a493c;         /* warm umber secondary captions (6.5:1 on #efe5d5) */
--panel: #b6331a;         /* terracotta feature panel (#f5efe6 text: 5.6:1) */
--panel-strong: #1c4e35;  /* forest-green panel (#f5efe6 text: 8.6:1) */
--line: #1c4e35;          /* crisp 1.5px architectural illustration stroke */
```

Forbidden:
- high-contrast editorial serif as the main cover headline (`SD1`) — keep main display in wide extra-bold geometric sans (`Montserrat` 900); reserve `Cormorant Garamond` strictly for secondary section subheads
- gradients, blurred drop shadows, or glassmorphism (`K3`)
- reflexive `1px` grey divider lines or rounded SaaS card kits (`SD3`, `K2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Montserrat:wght@600;700;900&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Primary display title & section heading | Montserrat | 900 (ALL CAPS, wide geometric impact, `#b6331a`) |
| Editorial subhead / chapter phrase | Cormorant Garamond | 600 (Title Case, `#f5efe6` on dark or `#b6331a` on cream) |
| Body copy & deliverables | DM Sans | 500 (`>= 22px`) |
| Corner captions & metadata | DM Sans | 600 (UPPERCASE) |

Suggested sizes:

```text
Cover Title:      116-140px (ALL CAPS, Montserrat 900, line-height 0.9)
Section Heading:  52-64px (ALL CAPS, Montserrat 900)
Editorial Phrase: 44-56px (Cormorant Garamond 600)
Body:             22-24px (DM Sans 500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Architectural Line-Art:** Crisp `#1c4e35` (or `#f5efe6` on dark panels) `1.8px` fine-line interior/architectural illustrations anchored behind or beside stepped color blocks.
- **Stepped Modular Block Cutouts:** Crisp `0px`-radius interlocking rectangular block clusters in `#b6331a` (on cream) or `#efe5d5` (on terracotta/forest green).
- **60/40 Color-Blocked Splits:** Full-bleed terracotta left panel paired with deep forest-green right panel.

## Layout Rules

- **Cover (`cover-terracotta-atelier`):** Centered stacked wide `Montserrat 900` terracotta title overlapping crisp forest-green architectural linework + a stepped terracotta block cutout, balanced by clean bottom-corner narrative blurbs.
- **Interior rhythm:** Alternate between 60/40 terracotta/forest-green splits, full-bleed terracotta agendas, horizontal 4-photo target-audience strips, and asymmetric right-side 2×2 editorial photo collages.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 architectural, interior, or craft editorial photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked architectural, interior, or subject-matched editorial photography from the internet (saved locally in `./outputs/html/assets/`).
- **Sharp matted frames:** Use crisp `border-radius: 0`, zero border, zero drop shadow, and generous `#efe5d5` margins around every photo (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Color & surface treatment:** Warm, sunlit natural-light full-color photography that harmonizes with `#efe5d5`, `#b6331a`, and `#1c4e35`.
- **Logos & UI screenshots:** Place on `#efe5d5` or `#ffffff` with `object-fit: contain` and `16px` padding.
- **Offline / No-Photo Fallback:** Replace photo grids with stepped `#1c4e35` / `#b6331a` color blocks and oversized `Cormorant Garamond` pull quotes.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **Anti-`SD1` Check:** Always include deep forest green (`#1c4e35`) and wide `Montserrat 900` display so the deck never collapses into generic cream-terracotta serif AI templates.
- **No `SD3` / `SD4`:** Separate lists with open color-block space and spacing, never hairline dividers or tracked mono eyebrows.
- **Contrast Floor:** Keep `#1c4e35` on `#efe5d5` (`8.1:1`), `#b6331a` large display on `#efe5d5` (`5.3:1`), and `#f5efe6` on `#b6331a` / `#1c4e35` (`>= 5.6:1`).

## Checklist

- [ ] Does the palette balance warm cream (`#efe5d5`), rust-terracotta (`#b6331a`), and deep forest green (`#1c4e35`)?
- [ ] Are main titles wide ALL-CAPS `Montserrat` (`900`), not serif?
- [ ] Are photographs crisp `0px`-radius sharp rectangles matted cleanly inside generous margins (using real high-quality internet photos when user supplies none)?
- [ ] Are body paragraphs `>= 22px` with zero soft drop shadows?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
