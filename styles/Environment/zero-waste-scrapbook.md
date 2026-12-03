# Zero Waste Scrapbook

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAGYfuAivIE/

## Visual Identity & Material World

- **Best for:** Zero-waste campaigns, circular-economy pitches, eco-lifestyle brand decks, and community sustainability initiatives.
- **Material lineage:** Tactile eco-zine scrapbook mixing graph notebook paper, torn kraft cardboard borders, angled Polaroids, and bold lemon-yellow highlights.
- **Signature motifs:** Warm `#FBF7EC` graph paper, torn `#B58A5B` kraft cardboard edges, angled `#FFFFFF` Polaroid frames with painted X tape marks, green tag pills (`REFUSE`, `REDUCE`, `REUSE`, `RECYCLE`), and recycling arrows.

## Color System (WCAG AA Verified)

- **Canvas:** #FBF7EC (Warm Cream Graph Paper) alternating with #2E7B4D (Crinkled Forest Green) and #F3DD14 (Lemon Yellow) accent spreads
- **Surfaces:** #FFFFFF angled Polaroid frames; #B58A5B torn kraft cardboard strips; #2E7B4D solid forest-green pill tags
- **Ink / Typography:** #1F4B2C (Deep Forest Green on cream — 9.6:1), #1A241D (Charcoal on yellow — 12.1:1), #FFFFFF (on `#2E7B4D` forest green — 5.2:1)
- **Accents:** #2E7B4D (Forest Green), #F3DD14 (Lemon Yellow), #B58A5B (Kraft Cardboard)
- **Contrast Floor:** `#1F4B2C` on `#FBF7EC` (`9.6:1`), `#1A241D` on `#F3DD14` (`12.1:1`), `#FFFFFF` on `#1F4B2C` (`9.9:1`).

## Typography

- **Display / Slide Headlines:** 'Bricolage Grotesque' (800, chunky hand-cut ALL-CAPS display with thick white sticker outline & green offset shadow) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, clean rounded sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked zero-waste photography (kraft bags, reusable bottles, potted seedlings, community gardening, compost/recycling) locally into `./outputs/html/assets/` across ~60–80% of slides. Frame photos as angled `#FFFFFF` Polaroid prints (`padding: 12px 12px 36px`), torn-kraft collage cutouts, or 4-quadrant campaign grids (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Mount campaign charts, waste-diversion data, and brand marks inside `#FFFFFF` taped index cards (`border: 2px solid #1F4B2C`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve authentic scrapbook zero-waste elements — Polaroid borders, kraft tape strips, recycling arrows, and real eco-lifestyle photography — never sterile corporate white boxes.
- **No `SD3` Hairline Dividers:** Separate zones using torn kraft bands, Polaroid framing, and solid forest-green pill badges.
- **Legibility Over Collage:** Keep all live text on clean cream graph sheets or solid opaque `#FFFFFF` / `#1F4B2C` cards.

## Checklist

- [ ] Are all palette tokens faithful to **Zero Waste Scrapbook** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
