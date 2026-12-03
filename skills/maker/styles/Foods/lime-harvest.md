# Lime Harvest

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAHL7YZ6tFo/

## Visual Identity & Material World

- **Best for:** Nutrition & healthy-eating workshops, farm-to-table menus, wellness education, and fresh-produce brand storytelling.
- **Material lineage:** Bright chartreuse vertical-striped wallpaper paired with forest-green scalloped sticker cards, caramel brush-stroke banners, and lush gouache whole-food illustrations.
- **Signature motifs:** Bright `#DFF06E` lime-yellow canvas with subtle `#CFE65C` vertical stripes, `#319341` forest-green scalloped-edge sticker cards, `#B87B32` caramel brush banners, 6-point green asterisks, and illustrated fresh produce & plated whole-food meals.

## Color System (WCAG AA Verified)

- **Canvas:** #DFF06E (Bright Chartreuse / Lime-Yellow with subtle `#CFE65C` vertical stripe texture)
- **Surfaces:** #319341 (Vibrant Forest-Green Scalloped Sticker Cards) and #9C6422 (Warm Caramel Brush Pill Banners)
- **Ink / Typography:** #1E5E29 (Deep Forest Green Display on lime — 6.6:1), #FFFFFF (Pure White inside `#267A34` scalloped cards — 5.2:1 and `#8C561B` caramel banners — 5.6:1)
- **Accents:** #319341 (Forest Green), #B87B32 (Caramel Ochre), #E25B2A (Tomato Coral)
- **Contrast Floor:** `#1E5E29` on `#DFF06E` (`6.6:1`), `#FFFFFF` on `#267A34` (`5.2:1`), `#1A2B14` on `#DFF06E` (`12.9:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, playful chunky cut-out display in Title Case) paired with 'Caveat' (700, casual brush script subheaders) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, clean readable sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked fresh-produce, salad-bowl, or grilled-salmon meal photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside scalloped or softly rounded `#FFFFFF` sticker frames (`border: 4px solid #267A34`, `border-radius: 28px`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place daily meal plans, macronutrient breakdowns, and grocery checklists inside `#267A34` forest-green scalloped cards with `#FFFFFF` text (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Always include recognizable fresh produce and whole-food meal art (avocado, salmon, tomatoes, herbs, salad bowl, scalloped green sticker frames) — never generic green diet icons.
- **Contrast Floor:** Darken green headings on `#DFF06E` lime to `#1E5E29` (`6.6:1`) and use `#267A34` behind `#FFFFFF` card copy (`5.2:1`).
- **No Cold Greys or Glassmorphism:** Keep surfaces vibrant, organic, and tactile.

## Checklist

- [ ] Are all palette tokens faithful to **Lime Harvest** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
