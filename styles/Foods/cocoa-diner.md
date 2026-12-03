# Cocoa Diner

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAG3udJbXcI/

## Visual Identity & Material World

- **Best for:** Fast-food history talks, fun culinary-culture decks, QSR/snack marketing workshops, and youth food-industry explainers.
- **Material lineage:** Warm chocolate-brown diner chalkboard-meets-illustration board with chunky white marker headlines, golden-yellow handwritten notes, and lively flat-vector diner food art.
- **Signature motifs:** Warm `#5C4332` chocolate-brown canvas with `#6B503E` organic corner blobs, flat-vector sesame burgers, pepperoni pizza slices, tacos, fries, hand-drawn `#F6C844` yellow marker underlines, daisy asterisks, and `#E38D3B` amber ribbon squiggles.

## Color System (WCAG AA Verified)

- **Canvas:** #5C4332 (Warm Mid-Dark Chocolate Brown)
- **Surfaces:** #6B503E (Slightly Lighter Warm Taupe-Brown Organic Corner Blobs)
- **Ink / Typography:** #FFFFFF (Pure White Display — 8.8:1 on chocolate brown), #F6C844 (Golden Yellow Accent/Body — 6.0:1)
- **Accents:** #F6C844 (Golden Yellow), #E38D3B (Warm Amber Ribbon), #DC5B52 (Coral Ketchup Red)
- **Contrast Floor:** `#FFFFFF` on `#5C4332` (`8.8:1`), `#F6C844` on `#5C4332` (`6.0:1`), `#2B1B12` on `#F6C844` (`10.2:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, playful chunky rounded marker display in Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Quicksand' (600/700, casual friendly sans in warm cream/gold, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked gourmet burger, pizza, or diner-food photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside rounded `24px` cards with `4px solid #F6C844` golden borders (`object-fit: cover`) balanced beside vector food doodles.
- **Logos, Charts & UI Screenshots:** Mount QSR market stats or food-trend charts inside `#4A3426` deep cocoa cards with `#F6C844` gold bars and `#FFFFFF` labels (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Always include recognizable diner illustrations (sesame burger, pizza slice, taco, yellow marker underline, daisy stars) — never bare brown boxes.
- **Legibility Rule:** Use `#FFFFFF` or `#FFF5D6` warm cream for longer body paragraphs on `#5C4332` chocolate brown (`>= 8.0:1`) and reserve `#F6C844` gold for subheads/callouts (`6.0:1`).
- **No Cold Dark-Mode Greys:** Keep every dark surface warm cocoa/espresso.

## Checklist

- [ ] Are all palette tokens faithful to **Cocoa Diner** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
