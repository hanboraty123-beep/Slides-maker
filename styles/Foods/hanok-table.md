# Hanok Table

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAHJUfSdbqc/

## Visual Identity & Material World

- **Best for:** Korean cuisine decks, modern Asian restaurant launches, culinary heritage briefings, and artisanal food-brand proposals.
- **Material lineage:** Warm rice-paper editorial accented with terracotta brick-red typography, delicate taupe *hanok* curved-roof line art, and bright circular/diagonal dish photography.
- **Signature motifs:** Warm `#F3ECE1` rice-paper canvas, delicate `#B59B7C` taupe *hanok* curved roof & cloud line-art in corners, two-tone charcoal + `#8E2C1E` terracotta headlines, brick-red checkmark capsule pills, and circular dish cutouts.

## Color System (WCAG AA Verified)

- **Canvas:** #F3ECE1 (Warm Rice-Paper Beige)
- **Surfaces:** #E8DDD0 (Soft Warm Taupe Accent Blocks) and #8E2C1E (Solid Terracotta Capsule Pills)
- **Ink / Typography:** #1B2327 (Deep Charcoal-Navy — 13.7:1 on beige), #8E2C1E (Terracotta Emphasis — 6.9:1), #FFFFFF (on terracotta pills — 7.9:1)
- **Accents:** #8E2C1E (Terracotta Brick Red), #B59B7C (Warm Taupe Line-Art), #1B2327 (Ink Navy)
- **Contrast Floor:** `#1B2327` on `#F3ECE1` (`13.7:1`), `#8E2C1E` on `#F3ECE1` (`6.9:1`), `#FFFFFF` on `#8E2C1E` (`7.9:1`).

## Typography

- **Display / Slide Headlines:** 'Playfair Display' (700, modern flared editorial serif in Title Case with two-tone charcoal + brick-red emphasis) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked Korean & modern Asian culinary photography (bibimbap bowls, assorted banchan, kimbap platters, culinary street food) locally into `./outputs/html/assets/` across ~65–80% of slides. Frame photos via diagonal edge bleeds and crisp circular bowl cutouts (`border-radius: 50%`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place culinary trend lists and brand marks on `#F3ECE1` open paper with `#8E2C1E` circular icon markers and `#B59B7C` taupe architectural accents (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Feature delicate *hanok* curved-roof line art, wooden chopstick/bowl framing, and bright natural-light dish photography — never sterile stock grids.
- **Warm Paper Discipline:** Never substitute pure `#FFFFFF` or cold greys for the `#F3ECE1` rice-paper canvas.
- **No `SD3` Hairline Dividers:** Separate sections with `#8E2C1E` terracotta pills and asymmetric photo bleeds.

## Checklist

- [ ] Are all palette tokens faithful to **Hanok Table** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
