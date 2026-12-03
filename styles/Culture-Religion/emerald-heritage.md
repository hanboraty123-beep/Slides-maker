# Emerald Heritage

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHQwxjXdc4/

## Visual Identity & Material World

- **Best for:** National culture profiles, African & global heritage showcases, civic-identity talks, and contemporary documentary decks.
- **Material lineage:** Bold alternating alabaster-and-emerald editorial poster cadence pairing ultra-condensed display typography with crisp cultural portrait, monument, and landscape photography.
- **Signature motifs:** Strict alternating `#F7F7F2` warm alabaster and `#008443` deep emerald-green canvases, ultra-condensed poster headlines, bottom emerald edge strips, thin architectural rules, and sharp rectangular/cutout heritage photography.

## Color System (WCAG AA Verified)

- **Canvas:** #F7F7F2 (Warm Alabaster) alternating with #007A3D (Deep Emerald Green)
- **Surfaces:** #FFFFFF (Crisp Alabaster Photo Mats) and #006633 (Deep Emerald Feature Panels)
- **Ink / Typography:** #1C241E (Deep Charcoal on alabaster — 14.9:1), #FFFFFF (Pure White on `#007A3D` emerald — 5.3:1)
- **Accents:** #008751 (Heritage Emerald Green), #C9A45C (Warm Sandstone Gold), #1C241E (Charcoal Ink)
- **Contrast Floor:** `#1C241E` on `#F7F7F2` (`14.9:1`), `#FFFFFF` on `#007A3D` (`5.3:1`), `#FFFFFF` on `#006633` (`7.0:1`).

## Typography

- **Display / Slide Headlines:** 'Anton' (400, ultra-condensed extra-bold ALL-CAPS poster display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp neutral sans + uppercase micro-labels, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked cultural-heritage, architectural-monument, landscape, and community-portrait photography locally into `./outputs/html/assets/` across ~75–85% of slides. Frame photos in sharp-edged (`border-radius: 0`) split-screen panels, corner insets, and horizontal 3-photo strips (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Mount heritage timelines and regional data directly on `#F7F7F2` or `#007A3D` with thin `1.5px` rules and `#C9A45C` sandstone-gold callout numerals (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve the proud alternating alabaster/emerald editorial poster aesthetic and crisp heritage photography — never clutter with generic cartoon icons.
- **Contrast Floor:** Use `#007A3D` or `#006633` behind `#FFFFFF` white copy (`>= 5.3:1`) for unmistakable legibility.
- **No Rounded SaaS Cards:** Keep photo crops and color-blocks razor-sharp and editorial.

## Checklist

- [ ] Are all palette tokens faithful to **Emerald Heritage** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
