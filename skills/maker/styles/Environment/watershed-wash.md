# Watershed Wash

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAHD1pI_yik/

## Visual Identity & Material World

- **Best for:** Water conservation talks, environmental-impact case studies, pollution-awareness lessons, and municipal ecology briefings.
- **Material lineage:** Soft butter-yellow watercolor sky wash paired with flat warm sand text cards and vivid cartoon ecological-watershed illustrations.
- **Signature motifs:** Warm `#FAF2D8` watercolor wash, flat `#DECFA2` sand-tan text cards, cerulean `#218FD4` river/pond waves, cattails, water drops, sea turtle, and watershed/pollution narrative scenes.

## Color System (WCAG AA Verified)

- **Canvas:** #FAF2D8 (Warm Cream / Butter-Yellow Watercolor Wash)
- **Surfaces:** #DECFA2 (Flat Warm Sand/Tan Rectangular Cards) and #F3E9C9 subtle callout blocks
- **Ink / Typography:** #1A1A1A (Charcoal Black — 15.6:1 on cream, 11.4:1 on sand)
- **Accents:** #218FD4 (Cerulean River Blue), #7EA424 (Olive Foliage Green), #A86428 (Ochre Earth), #C83232 (Alert Crimson)
- **Contrast Floor:** `#1A1A1A` on `#FAF2D8` (`15.6:1`), `#1A1A1A` on `#DECFA2` (`11.4:1`), `#FFFFFF` on `#176B9E` (`5.7:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, clean bold geometric sans in Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp left-aligned sans inside sand cards, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked river, watershed, or marine-conservation photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside `#DECFA2` sand-bordered cards (`border: 4px solid #DECFA2`, `border-radius: 14px`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place water-quality bar charts and environmental metrics inside `#DECFA2` sand cards with `#218FD4` river-blue and `#7EA424` olive bars (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Anchor slides with recognizable watershed illustrations (flowing cerulean river waves, reeds/cattails, water droplets, marine wildlife, trees) rather than bare geometric shapes.
- **No Neon or Dark-Mode Overrides:** Preserve the warm sunlit cream-and-sand editorial watercolor mood.
- **No `SD3` Hairline Dividers:** Use solid `#DECFA2` sand cards against the `#FAF2D8` cream wash to separate content zones.

## Checklist

- [ ] Are all palette tokens faithful to **Watershed Wash** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
