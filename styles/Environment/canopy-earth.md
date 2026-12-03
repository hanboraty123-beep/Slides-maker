# Canopy Earth

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAGRX07PRdg/

## Visual Identity & Material World

- **Best for:** Corporate ESG reports, sustainability strategy pitches, forestry/carbon-offset decks, and green-tech company profiles.
- **Material lineage:** Modern corporate-eco editorial combining deep forest-green slides with crisp white curved foreground slabs and geometrically masked nature photography.
- **Signature motifs:** Aerial forest canopy hero backdrops, crisp `#FFFFFF` curved corner slabs, `#8DC641` lime-sprout pill badges, 12-line radiating starbursts, rectangular halftone dot grids, and arched/pill/circle nature photo masks.

## Color System (WCAG AA Verified)

- **Canvas:** #183C14 (Deep Forest Green) with #FFFFFF curved foreground hero cards on cover/closing
- **Surfaces:** #2B5424 (Mid-Forest Green Cards), #FFFFFF (Crisp White Foreground Slabs), #8DC641 (Lime Sprout Accent Pills)
- **Ink / Typography:** #FFFFFF (on `#183C14` — 12.6:1), #183C14 (on `#FFFFFF` — 12.6:1 and on `#8DC641` — 5.7:1)
- **Accents:** #8DC641 (Lime Sprout Green), #5A8242 (Muted Olive), #FFFFFF (Pure White)
- **Contrast Floor:** `#FFFFFF` on `#183C14` (`12.6:1`), `#183C14` on `#FFFFFF` (`12.6:1`), `#142E10` on `#8DC641` (`6.8:1`).

## Typography

- **Display / Slide Headlines:** 'Anton' (400, blocky condensed ALL-CAPS cover) paired with 'Plus Jakarta Sans' (800, bold geometric interior headings) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean modern sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked nature and forestry photography (aerial green canopy, hands holding seedling in soil, sunlit leaves, forest wildlife, glass globe on moss) locally into `./outputs/html/assets/` across ~70–85% of slides. Frame photos inside rotating geometric masks — arches, stadium pills, circles, and quarter-arch edge sweeps (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place ESG KPI charts, carbon-offset diagrams, and corporate logos inside `#2B5424` forest panels or `#FFFFFF` rounded cards (`16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Pair authentic canopy/seedling photography with crisp starbursts, halftone dot matrices, and lime sprout pills — never generic flat stock icons.
- **Contrast Floor:** Always set text inside `#8DC641` lime pills in `#142E10` deep forest ink (`6.8:1`), never white text on lime.
- **No Generic Glassmorphism:** Keep all `#FFFFFF` and `#2B5424` cards crisp and opaque.

## Checklist

- [ ] Are all palette tokens faithful to **Canopy Earth** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
