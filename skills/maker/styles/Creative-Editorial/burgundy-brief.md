# Burgundy Brief

## Overview

Generate tactile, studio-moodboard creative briefs built on an asymmetric warm oatmeal (`#dfd3ca`) and deep burgundy-wine (`#58222f`) split canvas, expressive flowing brush script (`Pacifico` / `Sacramento`) paired with refined high-contrast serif (`Cormorant Garamond`), muted gold-cream (`#cbb98a`) spiky starbursts, halftone corner dots, scalloped postage-stamp callout cards, and tilted Polaroid-bordered workshop prints pinned with metallic binder clips.

## Design Philosophy

- **Asymmetric burgundy-and-oatmeal moodboard:** Anchor covers and section splits in rich wine-burgundy (`#58222f`) juxtaposed with warm oatmeal paper (`#dfd3ca`) and occasional soft mauve-blush (`#e2b4cb`) panels so decks feel like a physical creative director's briefing board.
- **Script + tall serif editorial pairing:** Pair flowing white script (`Sacramento` / `Pacifico`) directly over tall crisp uppercase serif (`Cormorant Garamond`) on deep burgundy (`#58222f`), backed by clean `DM Sans` (`>= 22px`) body copy for effortless legibility.
- **Clipped Polaroid storytelling:** Frame candid studio, campaign, or brand photography inside tilted thick `#f6f2ee` cream-bordered Polaroid mats pinned at the top by a sleek silver binder clip or angled masking tape strip.
- **Tactile paper-card variety:** Rotate cleanly across clipped 3-card objective rows, burgundy-top / oatmeal-bottom audience grids, scalloped postage-stamp key-message cards, and torn-paper horizontal timelines (`01 -> 02 -> 03 -> 04`).

## Visual Reference

Think of agency creative briefs, campaign kickoffs, brand moodboards, studio pitch decks, and tactile editorial storytelling.

## Canvas

```text
Width: 1600px
Height: 900px
Padding: 96px horizontal (--edge), 108px top, 96px bottom
```

## Color System

```css
--bg: #58222f;            /* deep wine-burgundy primary canvas */
--fg: #f6f2ee;            /* warm paper-white headlines & body on burgundy (11.2:1 on #58222f) */
--accent: #dfd3ca;        /* warm oatmeal paper split panel & Polaroid backdrop (#2a1a1d ink: 11.4:1) */
--accent2: #cbb98a;       /* muted gold-cream starburst accents & metadata highlights */
--muted: #e2cfd2;         /* soft blush-cream secondary copy on burgundy (8.7:1 on #58222f) */
--panel: #f6f2ee;         /* crisp warm paper note card / Polaroid mat (#2a1a1d ink: 14.9:1) */
--panel-strong: #e2b4cb;  /* pastel mauve-blush tape & secondary accent panel */
--line: #cbb98a;          /* muted gold-cream structural accent */
```

Forbidden:
- orange/terracotta `SD1` warmth — keep the red strictly deep cool wine-burgundy (`#58222f`) paired with oatmeal (`#dfd3ca`) and blush (`#e2b4cb`)
- dark neon/console aesthetics (`SD2`) or glassmorphism (`K3`)
- reflexive `1px` grey divider lines or identical unstyled SaaS card kits (`SD3`, `K2`)

## Typography

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@400;500;600&family=Pacifico&display=swap" rel="stylesheet">
```

| Role | Font | Weight |
|---|---|---|
| Expressive script lead word | Pacifico | 400 (Title Case, `#f6f2ee`) |
| Tall serif companion & section headings | Cormorant Garamond | 600 (ALL CAPS, `#f6f2ee` or `#58222f`) |
| Body copy & brief notes | DM Sans | 400 / 500 (`>= 22px`) |
| Metadata & labels | DM Sans | 600 |

Suggested sizes:

```text
Cover Script:     92-112px (Pacifico 400, line-height 0.95)
Cover Serif:      116-136px (ALL CAPS, Cormorant Garamond 600, line-height 0.88)
Section Heading:  54-66px (ALL CAPS, Cormorant Garamond 600)
Body:             22-24px (DM Sans 400/500, line-height 1.52)
Label / Caption:  16-18px
Page Number:      14px
```

## Signature Visual Motifs (Inline SVG / CSS)

- **Asymmetric 38/62 Split Canvas:** Left oatmeal (`#dfd3ca`) band dotted with burgundy halftone circles paired with a right deep burgundy (`#58222f`) main stage.
- **Silver Binder Clip & Polaroid Print:** Tilted `#f6f2ee` Polaroid frame (`16px` sides/top, `46px` bottom mat) pinned at top-center by a clean geometric metallic silver binder clip.
- **Spiky Muted-Gold Starbursts & Scalloped Stamp Cards:** Crisp 8-point `#cbb98a` starburst badges and scalloped postage-stamp burgundy cards on oatmeal backgrounds.

## Layout Rules

- **Cover (`cover-burgundy-brief`):** Left 38% oatmeal column holding an overlapping pair of clipped Polaroid studio photos over burgundy halftone dots; right 62% deep burgundy field with stacked `Pacifico` + `Cormorant Garamond` title, two gold starbursts, and clean bottom presenter credits.
- **Interior rhythm:** Alternate between 50/50 burgundy/oatmeal splits, 3-column clipped paper objective cards on oatmeal, burgundy-top / oatmeal-bottom audience strips, and scalloped postage-stamp key-message spreads.
- Keep all primary content inside `.main-frame` (`y = 108px` to `804px`) with `chrome=none` by default.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Even when the user provides no images (unless they explicitly opt out), proactively source 4–6 studio workshop, campaign, or moodboard Polaroid photos locally in `./outputs/html/assets/` (unique photo per slide/thumbnail — never repeat the same stock photo).
- **Photo-Led Style:** When the user does not supply images, source high-quality, non-watermarked creative-studio, workshop, campaign, or brand-lifestyle photography from the internet (saved locally in `./outputs/html/assets/`).
- **Clipped Polaroid frames:** Frame photos inside crisp `#f6f2ee` mats (`padding: 16px 16px 46px`, `border-radius: 0`, `transform: rotate(-2deg)` to `2deg`, subtle `0 6px 18px rgba(42,26,29,0.18)` physical paper lift) pinned with a top silver clip or angled `#e2b4cb` tape strip. Use `object-fit: cover` (`object-position: center 20%` for portraits).
- **Logos & UI screenshots:** Place inside a clean `#f6f2ee` card (`16px` padding, `object-fit: contain`).
- **Offline / No-Photo Fallback:** Replace Polaroid slots with clipped `#f6f2ee` paper note cards holding oversized `#58222f` serif pull quotes or campaign metrics.

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve recognizable subject/domain visual props (authentic inline SVG illustrations + real topic-matched photography) instead of bare colored circles or generic KPI boxes, and never reuse the same photo across multiple slides or gallery thumbnails.
- **No `SD1` Terracotta Drift:** Keep burgundy strictly cool deep wine (`#58222f`), never rusty orange terracotta.
- **No `SD3` / `SD4`:** Separate brief sections via alternating oatmeal/burgundy planes and clipped cards, never thin grey divider rules or monospace eyebrows.
- **Contrast Floor:** `#f6f2ee` on `#58222f` (`11.2:1`) and `#2a1a1d` on `#dfd3ca` / `#f6f2ee` (`>= 11.4:1`).

## Checklist

- [ ] Does the palette pair deep wine-burgundy (`#58222f`) with warm oatmeal (`#dfd3ca`), paper white (`#f6f2ee`), and muted gold (`#cbb98a`)?
- [ ] Are headlines paired in `Pacifico` script + ALL-CAPS `Cormorant Garamond` serif with `DM Sans` body copy (`>= 22px`)?
- [ ] Are photos framed as tilted Polaroid prints pinned with clips/tape (using real high-quality internet photos when user supplies none)?
- [ ] Is contrast `>= 4.5:1` across both burgundy and oatmeal surfaces?
- [ ] Do all primary content blocks stay inside `.main-frame` (`y = 108px` to `804px`)?
