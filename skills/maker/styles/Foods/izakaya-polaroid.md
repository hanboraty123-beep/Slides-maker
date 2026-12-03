# Izakaya Polaroid

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAHGs9t-ino/

## Visual Identity & Material World

- **Best for:** Japanese cuisine showcases, restaurant brand decks, izakaya/omakase concepts, and culinary travel presentations.
- **Material lineage:** Matte charcoal-black izakaya menu board accented with subtle dark *seigaiha* waves, crimson *kumo* clouds, key-pattern fretwork, and tilted white Polaroid dish prints.
- **Signature motifs:** Subtle `#1C1C1C` *seigaiha* overlapping wave background, crimson `#B01E28` swirling *kumo* corner clouds, continuous red-and-black key-pattern bottom border, wooden chopsticks, and tilted `#FFFFFF` Polaroid food frames.

## Color System (WCAG AA Verified)

- **Canvas:** #111111 (Matte Charcoal Black with subtle dark seigaiha wave pattern)
- **Surfaces:** #FFFFFF (Tilted Polaroid Photo Frames) and #1C1C1C (Dark Textured Content Panels)
- **Ink / Typography:** #FFFFFF (Pure White on charcoal — 18.8:1), #D9D9D9 (Soft Grey Support — 13.4:1), #111111 (inside white Polaroid captions)
- **Accents:** #B01E28 (Crimson Red), #C48E5B (Chopstick Wood Tan), #FFFFFF (Polaroid White)
- **Contrast Floor:** `#FFFFFF` on `#111111` (`18.8:1`), `#FFFFFF` on `#B01E28` (`6.4:1`), `#D9D9D9` on `#1C1C1C` (`12.1:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, friendly rounded geometric bold sans in Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp modern sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked Japanese culinary photography (sushi platters, tempura, ramen, sashimi, wooden dining counters) locally into `./outputs/html/assets/` across ~65–80% of slides. Frame photos as tilted `#FFFFFF` Polaroid cards (`padding: 12px 12px 34px`, slight `rotate(-3deg)`/`rotate(3deg)`), diagonal edge bleeds, or 3-column rectangular dish cards (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place culinary philosophy icons inside circular `#B01E28` crimson badges and menu charts on `#1C1C1C` matte panels (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve authentic Japanese culinary framing — *seigaiha* background waves, crimson *kumo* clouds, key-pattern fretwork border, chopsticks, and Polaroid dish photography.
- **No Neon Red Glows:** Keep `#B01E28` deep lacquer crimson matte and authoritative.
- **Clean Polaroid Contrast:** Keep tilted Polaroids clear of body text safe zones.

## Checklist

- [ ] Are all palette tokens faithful to **Izakaya Polaroid** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
