# Marigold Diya

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHcgFIbh4s/

## Visual Identity & Material World

- **Best for:** Hinduism & world-religions education, Diwali/festival celebrations, South Asian cultural arts, and spiritual-heritage talks.
- **Material lineage:** Deep royal-purple ceremonial tapestry crowned with marigold & mango-leaf *toran* garlands, golden corner mandalas, glowing earthen *diya* oil lamps, and lavender floor bands.
- **Signature motifs:** Deep `#412374` royal-purple canvas, `#6D529D` lavender-purple rounded cards & wavy floor bands, hanging `#F7B519` marigold & `#1BA83E` mango-leaf *toran* garlands, golden corner mandala filigree, glowing *diya* oil lamps, and 4-point gold sparkles.

## Color System (WCAG AA Verified)

- **Canvas:** #412374 (Deep Royal Purple)
- **Surfaces:** #5B3D8E / #6D529D (Lavender-Purple Rounded Cards & Wavy Bands) and #F8F3EA (Warm Ivory Cover Pill Badge)
- **Ink / Typography:** #F8F3EA (Warm Ivory on royal purple — 11.4:1), #F7B519 (Marigold Gold Display Highlights — 7.8:1), #2E1657 (Deep Purple on ivory pill — 12.8:1)
- **Accents:** #F7B519 (Marigold Gold), #E62E6B (Magenta Crimson), #1BA83E (Mango-Leaf Green)
- **Contrast Floor:** `#F8F3EA` on `#412374` (`11.4:1`), `#F8F3EA` on `#5B3D8E` (`7.3:1`), `#2E1657` on `#F8F3EA` (`12.8:1`).

## Typography

- **Display / Slide Headlines:** 'Playfair Display' (700, high-contrast classic serif in Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked glowing *diya* lamps, marigold garlands, or South Asian temple-architecture photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside arched or circular `#F7B519` marigold-gold borders (`border: 3px solid #F7B519`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Organize philosophical concepts and festival timelines inside `#5B3D8E` lavender-purple rounded cards with `#F7B519` gold headers (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Always render authentic ceremonial details — marigold & mango-leaf *toran* garland, glowing *diya* lamp flame, and radial golden mandala filigree — never generic purple gradient blobs.
- **No Neon Cyber Purple:** Keep `#412374` rich, matte, and textile-inspired rather than glowing synthwave.
- **Contrast Floor:** Maintain `#F8F3EA` warm ivory text on `#412374`/`#5B3D8E` (`>= 7.3:1`).

## Checklist

- [ ] Are all palette tokens faithful to **Marigold Diya** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
