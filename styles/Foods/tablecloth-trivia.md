# Tablecloth Trivia

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAGXHtFkZl8/

## Visual Identity & Material World

- **Best for:** Interactive healthy-food games, "This-or-That" nutrition quizzes, classroom wellness icebreakers, and culinary team-building decks.
- **Material lineage:** Retro diner graph-paper tablecloth alternating warm peach-cream intro spreads with cornflower-blue "Would You Rather" comparison boards.
- **Signature motifs:** Faint square tablecloth graph grid on `#FCE7DB` peach and `#7EA4DD` cornflower-blue grounds, retro-comic 3D offset drop-shadow headlines (`#E64833` with `#8A2014` shadow), top-down flat-lay tableware doodles (plates, forks, cutting board, coffee), and rounded-square (`squircle`) overhead food comparison photos.

## Color System (WCAG AA Verified)

- **Canvas:** #FCE7DB (Warm Peachy-Cream Grid) alternating with #7EA4DD (Cornflower Blue Grid on comparison/game slides)
- **Surfaces:** #FFFFFF (Crisp White Plate/Card Surfaces) and #F6C81C / #E64833 (Solid Stadium Pill Choice Badges)
- **Ink / Typography:** #8A2014 (Deep Tomato Ink on peach — 8.2:1), #2B1B17 (Espresso Ink on white & yellow pills — 14.8:1 / 10.6:1)
- **Accents:** #E64833 (Tomato Coral Red), #F6C81C (Sunflower Yellow), #7EA4DD (Cornflower Blue)
- **Contrast Floor:** `#2B1B17` on `#FCE7DB` (`13.2:1`), `#2B1B17` on `#F6C81C` (`10.6:1`), `#FFFFFF` on `#C73320` (`5.4:1`).

## Typography

- **Display / Slide Headlines:** 'Bricolage Grotesque' (800, bold retro-comic ALL-CAPS display with hard `#8A2014` 3D offset drop shadow) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Quicksand' (600/700, friendly rounded sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively auto-source real, non-watermarked overhead healthy-food photography (fruit bowls, smoothies, avocado toast, sushi, spring rolls, roasted veggies) locally into `./outputs/html/assets/` across ~45–60% of slides. Frame photos in symmetrical side-by-side rounded-square (`border-radius: 28px`, `4px solid #FFFFFF`) comparison cards with yellow pill labels underneath (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place quiz scorecards and nutrition breakdowns inside `#FFFFFF` rounded cards (`border: 3px solid #2B1B17`, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Preserve the graph-paper tablecloth grid, top-down illustrated plates/utensils, starburst sparkles, and side-by-side overhead food photos — never sterile quiz tables.
- **Contrast Floor:** Use `#2B1B17` dark ink inside `#F6C81C` yellow pills (`10.6:1`) and `#FFFFFF` inside `#C73320` deep tomato pills (`5.4:1`).
- **Hard Offset Shadows Only:** Zero blurry SaaS drop shadows.

## Checklist

- [ ] Are all palette tokens faithful to **Tablecloth Trivia** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
