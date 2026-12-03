# Fiesta Cobalt

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHICeMGC3Y/

## Visual Identity & Material World

- **Best for:** Vibrant cultural-heritage showcases, fiesta & community festivals, national-culture classes, and colorful civic celebrations.
- **Material lineage:** Saturated royal-cobalt festival board decorated with hanging *banderitas* bunting, crimson postage-stamp photo frames, sun-yellow stars, and tropical folk-art accents.
- **Signature motifs:** Vibrant `#2A43C4` royal-cobalt ground, `#D71915` flag-crimson cards & serrated postage-stamp photo borders, `#F7C82E` sun-yellow 8-point stars, hanging multicolored fiesta *banderitas* bunting, and tropical hibiscus blossoms.

## Color System (WCAG AA Verified)

- **Canvas:** #2A43C4 (Vibrant Royal Cobalt Blue)
- **Surfaces:** #B81410 / #D71915 (Crimson Cards, Numbered Pills & Serrated Postage-Stamp Frames) and #FFFFFF (Timeline Pills)
- **Ink / Typography:** #FFFFFF (Pure White on cobalt & crimson — 8.1:1 / 5.9:1), #1A1A1A (on white & sun-yellow pills — 17.5:1 / 11.4:1)
- **Accents:** #D71915 (Flag Crimson), #F7C82E (Sun Yellow), #F5428A (Fiesta Magenta), #FF9F1C (Marigold Orange)
- **Contrast Floor:** `#FFFFFF` on `#2A43C4` (`8.1:1`), `#FFFFFF` on `#B81410` (`5.9:1`), `#1A1A1A` on `#F7C82E` (`11.4:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, chunky playful rounded ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500/700, clean geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively auto-source real, non-watermarked cultural-festival, island/coastal heritage, and community-celebration photography locally into `./outputs/html/assets/` across ~45–60% of slides. Frame photos inside serrated `#D71915` crimson postage-stamp borders, red-ringed circles, or 3-column red vertical cards (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Present cultural timelines on hanging bunting rails with crisp `#FFFFFF` pills and `#1A1A1A` dark labels (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve authentic fiesta energy — hanging triangular *banderitas* bunting, serrated red postage-stamp photo borders, 8-point sun-yellow stars, and hibiscus florals.
- **Contrast Floor:** Always use `#1A1A1A` dark text inside `#F7C82E` yellow and `#FFFFFF` pills, and `#FFFFFF` text on `#2A43C4` cobalt (`8.1:1`).
- **No Dull Corporate Greys:** Keep the palette bold, celebratory, and high-saturation.

## Checklist

- [ ] Are all palette tokens faithful to **Fiesta Cobalt** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
