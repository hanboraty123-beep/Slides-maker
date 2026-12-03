# Putty Pixel

## Overview

Generate avant-garde Swiss retro-digital portfolios pairing a full-bleed monochrome editorial portrait cover with oversized acid-lime (`#e3ef7e`) script/pixel display typography, warm stone-putty (`#b5b2a5`) and deep olive-charcoal (`#3e3e37`) interior spreads, sharp borderless `0px`-radius modular photo grids, and fine monochrome botanical line accents.

## Design Philosophy

- **Avant-garde monochrome + acid-lime spark:** Anchor the cover in a dramatic full-bleed black-and-white editorial portrait overlaid with giant pale chartreuse/acid-lime (`#e3ef7e`) expressive script display (`Portfolio`), then transition into serene warm putty-grey (`#b5b2a5`) and deep olive-charcoal (`#3e3e37`) interior galleries.
- **Sharp borderless modular photo grids:** Display portfolio work with zero borders, zero tape, and zero drop shadows — crisp `0px`-radius squares and rectangles arranged in varied right-hand grids (staggered diptychs, 3×3 grids, 1-large + 3-small mosaics) paired with a consistent quiet left metadata rail.
- **Micro-editorial Swiss restraint:** Keep interior headings compact, uppercase, and crisp (`DM Sans` / `Space Grotesk`), giving photography and generous putty-grey whitespace the spotlight.
- **Contrast discipline:** Always use `#1a1a1a` ink on `#b5b2a5` putty grey (`8.4:1`) and `#e3ef7e` acid lime or `#f4f3ee` off-white on `#3e3e37` olive-charcoal (`>= 8.9:1`).

## Visual Reference

Think of contemporary graphic-design portfolios, art-direction lookbooks, fashion & interior studio showcases, independent design-agency reels, and gallery-grade editorial decks.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #b5b2a5;            /* warm stone-putty interior gallery canvas */
--fg: #1a1a1a;            /* crisp ink-black body copy & headings on putty (8.4:1 on #b5b2a5) */
--accent: #e3ef7e;        /* pale chartreuse / acid-lime cover & divider display (#1a1a1a ink: 14.9:1; on #3e3e37: 8.9:1) */
--accent2: #3e3e37;       /* deep olive-charcoal section divider canvas */
--muted: #3d3c36;         /* dark stone secondary captions (5.8:1 on #b5b2a5) */
--panel: #3e3e37;         /* deep olive-charcoal feature / divider panel */
--panel-strong: #e3ef7e;  /* acid-lime highlight tag */
--line: #3e3e37;          /* crisp 1px index rule (used strictly on Contents table rows) */
```

Forbidden:
- gradients, glassmorphism, or soft drop shadows (`K3`)
- rounded corners on portfolio photography (always `border-radius: 0`!)
- dark-console neon hacker styling (`SD2`) — acid lime `#e3ef7e` is soft pale chartreuse paired with warm stone putty `#b5b2a5`, never black-and-neon-green terminal UI!

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Pinyon+Script&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Oversized cover & divider script | Pinyon Script | 400 (`#e3ef7e` acid lime, monumental `210px–250px`) |
| Retro-digital micro accent / year | Silkscreen | 400 (sparingly for corner markers or section tags) |
| Interior section heading & client title | DM Sans | 700 (ALL CAPS, `#1a1a1a` on putty) |
| Body copy & deliverables | DM Sans | 400 / 500 (`>= 22px`) |

Suggested sizes:

```text
Cover Script:     210-250px (Pinyon Script 400, #e3ef7e over B&W portrait)
Divider Script:   160-190px (Pinyon Script 400, #e3ef7e on #3e3e37)
Section Heading:  44-52px (ALL CAPS, DM Sans 700)
Body:             22-24px (DM Sans 400/500, line-height 1.5)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Full-Bleed B&W Editorial Cover + Acid-Lime Script:** Dramatic edge-to-edge grayscale portrait with subtle dark scrim (`rgba(26,26,26,0.28)`) beneath sweeping `#e3ef7e` `Pinyon Script` typography and four-corner micro credits.
- **Modular Left-Rail + Right-Grid Spreads:** Quiet 32% left text column (project name top, deliverables bottom) paired with 68% sharp borderless color photography grids.
- **Botanical Line Engraving Accents:** Delicate monochrome fine-line botanical SVG illustrations peeking quietly from the right edge of Contents or behind `#3e3e37` section dividers.

## Layout Rules

- **Cover (`cover-putty-pixel`):** Full-bleed high-contrast B&W editorial portrait filling the `1600x900` frame, giant centered `#e3ef7e` `Pinyon Script` title, and crisp `#e3ef7e` four-corner metadata tags.
- **Interior rhythm:** Alternate between putty-grey Contents with right botanical engraving, asymmetric About split (B&W portrait left + bio right), deep olive-charcoal `#3e3e37` chapter dividers, and varied right-hand sharp photo grids on `#b5b2a5` putty.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default (cover full-bleed photo may touch canvas edges).

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 high-contrast portrait, fashion, or gallery interior photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked editorial portrait, fashion, architecture, or interior photography from the internet (saved locally in `./outputs/html/assets/`).
- **Sharp 0px-radius borderless crops:** Zero borders, zero shadows, `border-radius: 0`, `object-fit: cover` (`object-position: center 20%` for portraits).
- **Color & surface treatment:** Use crisp high-contrast monochrome (`filter: grayscale(100%) contrast(1.08)`) for the full-bleed cover and About portrait, and rich curated full-color photography for interior case-study grids.
- **Logos & UI screenshots:** Place inside `#f4f3ee` sharp-cornered tiles (`object-fit: contain`, `16px` padding).
- **Offline / No-Photo Fallback:** Use `#3e3e37` olive-charcoal full-bleed canvas with giant `#e3ef7e` script display and monochrome botanical linework.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD2` Console Drift:** Pale chartreuse `#e3ef7e` + warm putty `#b5b2a5` + classic script is Swiss editorial gallery design, never a dark hacker console.
- **No Reflexive Dividers (`SD3`):** Use thin `1px` rules strictly on the Contents index table, never between stacked paragraphs.
- **Contrast Floor:** `#1a1a1a` on `#b5b2a5` (`8.4:1`) and `#e3ef7e` on `#3e3e37` (`8.9:1`).

## Checklist

- [ ] Does the cover feature a full-bleed B&W editorial portrait overlaid with monumental `#e3ef7e` acid-lime script?
- [ ] Do interior slides use warm stone-putty (`#b5b2a5`) and deep olive-charcoal (`#3e3e37`) canvases?
- [ ] Are all portfolio photos sharp `0px`-radius borderless crops (using real high-quality internet photos when user supplies none)?
- [ ] Is body copy `>= 22px` in `DM Sans` with `#1a1a1a` ink on putty?
- [ ] Do all live text blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
