# Lantern Noodle

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAGxR_ik5po/

## Visual Identity & Material World

- **Best for:** Asian street-food decks, culinary culture showcases, restaurant concept pitches, and food-festival storytelling.
- **Material lineage:** Warm brick-red noodle-shop poster board with golden-yellow menu plaques and richly illustrated Asian breakfast bowls.
- **Signature motifs:** Deep `#8C1D18` brick-red canvas, `#F6C344` golden-yellow headline/pill plaques, illustrated ramen bowls (soft-boiled egg, narutomaki, scallions), red chopsticks, hanging red-gold lanterns, and 4-point sparkle stars.

## Color System (WCAG AA Verified)

- **Canvas:** #8C1D18 (Deep Brick Red)
- **Surfaces:** #F6C344 (Golden Yellow Menu Panels & Pills) and #6B120E (Deep Maroon Framed Cards)
- **Ink / Typography:** #F8EBD7 (Warm Cream on brick red — 8.1:1), #2B140E (Espresso Ink on golden yellow — 10.6:1)
- **Accents:** #F6C344 (Golden Yellow), #6AB038 (Scallion Green), #F8EBD7 (Rice Cream)
- **Contrast Floor:** `#F8EBD7` on `#8C1D18` (`8.1:1`), `#2B140E` on `#F6C344` (`10.6:1`), `#F6C344` on `#6B120E` (`7.9:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, bold playful rounded ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Quicksand' (600/700, warm rounded sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked Asian ramen, dim sum, or street-food photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside arched or rounded `#F6C344`-bordered plaques (`border: 4px solid #F6C344`, `border-radius: 24px`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place restaurant menus, regional food maps, and brand marks on `#F6C344` or `#F8EBD7` warm cream plaques (`16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Showcase unmistakable culinary props — steaming noodle bowls, chopsticks, hanging lanterns, and herb/spice accents — never generic flat food icons.
- **No Cold Blue/Grey SaaS Panels:** Keep every surface warm (brick red, maroon, golden yellow, rice cream).
- **Contrast Floor:** Always use `#2B140E` dark espresso text on `#F6C344` golden yellow (`10.6:1`) and `#F8EBD7` cream on `#8C1D18` brick red (`8.1:1`).

## Checklist

- [ ] Are all palette tokens faithful to **Lantern Noodle** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
