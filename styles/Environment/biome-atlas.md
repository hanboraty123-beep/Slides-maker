# Biome Atlas

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAHP6kj-9Iw/

## Visual Identity & Material World

- **Best for:** Geography & climate lectures, biodiversity reports, ecosystem comparisons, and earth-science research seminars.
- **Material lineage:** Illustrated natural-history field atlas combining pale icy-blue sky washes, tall condensed color-coded headings, world climate maps, and biome photo+wildlife splits.
- **Signature motifs:** World climate map silhouettes, color-coded biome headings (`#637794` polar slate, `#4F7B38` temperate forest, `#C97A34` arid terracotta), weather icons (sun, thermometer, rain cloud), and multi-biome flora/fauna strips.

## Color System (WCAG AA Verified)

- **Canvas:** #EAF4FA (Pale Icy-Blue Sky) alternating with #F5F5F0 (Warm Atlas Off-White)
- **Surfaces:** #FFFFFF (Clean White Atlas Panels behind maps and two-column field notes)
- **Ink / Typography:** #262A2E (Dark Slate Charcoal — 13.5:1 on icy blue & off-white)
- **Accents:** #637794 (Polar Slate Blue), #4F7B38 (Forest Green), #C97A34 (Terracotta Desert), #C4A468 (Savanna Gold)
- **Contrast Floor:** `#262A2E` on `#EAF4FA` (`13.5:1`), `#3B5E2A` on `#F5F5F0` (`7.1:1`), `#FFFFFF` on `#4F7B38` (`5.1:1`).

## Typography

- **Display / Slide Headlines:** 'Oswald' (700, tall condensed ALL-CAPS editorial sans, color-coded per biome/chapter) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, compact structured field-note sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively auto-source real, non-watermarked biome photography (glaciers, temperate forests, deserts, savannas, rainforests, coastlines) locally into `./outputs/html/assets/` across ~35–50% of slides. Place biome photos in crisp rectangular bottom-left or side-split atlas frames (`border-radius: 10px`, `border: 2px solid #CBD8E2`, `object-fit: cover`) paired with flat vector flora/fauna vignettes.
- **Logos, Charts & UI Screenshots:** Render climate maps, precipitation graphs, and ecological tables on `#FFFFFF` atlas plates with crisp `#637794` slate rules (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Pair real biome photography with geographic silhouettes, weather icons, and recognizable flora/fauna cutouts (pines, cacti, savanna acacia, glaciers) — never generic icon grids.
- **Disciplined Atlas Grid:** Maintain clean 2-column field-note rhythm with generous margin breathing room.
- **Contrast Floor:** Darken accent text headings when placed on `#EAF4FA` so every heading exceeds `4.5:1`.

## Checklist

- [ ] Are all palette tokens faithful to **Biome Atlas** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
