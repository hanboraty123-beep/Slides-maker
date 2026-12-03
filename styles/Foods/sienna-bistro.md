# Sienna Bistro

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAFQyH3Y4bA/

## Visual Identity & Material World

- **Best for:** Fast-casual restaurant pitches, hospitality company profiles, food-delivery brand decks, and franchise expansion briefs.
- **Material lineage:** Clean warm-cream bistro deck structured by bold burnt-sienna sweeping quarter-circle arcs, thick circular photo rings, and halftone dot-matrix accents.
- **Signature motifs:** Warm `#FDF7F0` cream left column paired with sweeping `#7C320B` rust-brown quarter-circle arcs and circular photo rings on the right, 5×8 dotted halftone grids, cloche logo mark, and stadium pill buttons.

## Color System (WCAG AA Verified)

- **Canvas:** #FDF7F0 (Warm Cream / Off-White)
- **Surfaces:** #7C320B (Burnt Sienna / Rust Brown Pills, Curved Borders & Team Cards) and #FAF0E4 soft warm insets
- **Ink / Typography:** #7C320B (Burnt Sienna Display — 7.6:1 on cream), #1A1715 (Charcoal Body — 16.5:1), #FAF0E4 (Warm Cream on rust pills — 7.1:1)
- **Accents:** #7C320B (Burnt Sienna), #A35224 (Cinnamon Halftone Dots), #1A1715 (Charcoal)
- **Contrast Floor:** `#7C320B` on `#FDF7F0` (`7.6:1`), `#1A1715` on `#FDF7F0` (`16.5:1`), `#FAF0E4` on `#7C320B` (`7.1:1`).

## Typography

- **Display / Slide Headlines:** 'Montserrat' (800, heavy geometric ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp clean sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked gourmet food and hospitality photography (overhead noodle/poke bowls, artisan burgers, warm restaurant interiors, kitchen teams) locally into `./outputs/html/assets/` across ~65–80% of slides. Frame photos inside large right-side quarter-circle arcs or thick `8px solid #7C320B` circular rings (`border-radius: 50%`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place branch-expansion maps, menu pricing tables, and brand logos on `#FDF7F0` cream with `#7C320B` rust-brown pill headers (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Maintain the signature sweeping rust-brown circular photo arcs, halftone dot blocks, and cloche dining mark — never replace circular food plates with generic square cards.
- **Asymmetric 55/45 Rhythm:** Keep the left text column spacious and unboxed against the bold right-hand circular photo anchor.
- **No Neon or Gradients:** Keep `#7C320B` burnt sienna flat, matte, and appetizing.

## Checklist

- [ ] Are all palette tokens faithful to **Sienna Bistro** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
