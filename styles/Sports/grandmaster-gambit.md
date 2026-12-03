# Grandmaster Gambit

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAGXXiYTT9o/

## Visual Identity & Material World

- **Best for:** Chess tournaments, esports/strategy clubs, competitive mind-sports events, and championship briefings.
- **Material lineage:** Sharp diagonal tournament poster alternating deep charcoal and crisp white canvases with golden-amber wedges and stark black-and-white chessboard geometry.
- **Signature motifs:** Diagonal geometric split cover pairing matte-charcoal left typography with an angular golden-amber wedge and crisp chessboard-square motif; circular coach/player avatar badge; clean 3-column icon cards on white interior slides.

## Color System (WCAG AA Verified)

- **Canvas:** Alternates between #1E1D1B (Deep Charcoal Off-Black) and #FFFFFF (Crisp White)
- **Surfaces:** #2B2926 (Elevated Matte Charcoal cards on dark slides), #F4F3F1 (Soft Warm-Grey feature cards on light slides), #F2B729 / #D97828 diagonal geometric wedges
- **Ink / Typography:** #FFFFFF on `#1E1D1B` (`16.9:1`), #1E1D1B on `#FFFFFF` / `#F2B729` (`>= 10.6:1`)
- **Accents:** #F2B729 (Golden Amber-Yellow), #D97828 (Burnt Tangerine), #111111 (Chessboard Ink), #FFFFFF (Chalk White)
- **Contrast Floor:** `#FFFFFF` on `#1E1D1B` (`16.9:1`), `#1E1D1B` on `#F2B729` (`10.6:1`), `#1E1D1B` on `#FFFFFF` (`16.9:1`).

## Typography

- **Display / Slide Headlines:** 'Space Grotesk' (700, tightly tracked bold geometric sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500/700, with crisp italic metadata labels, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked chess match, focused player portrait, or tournament hall photos locally in `./outputs/html/assets/` when the user provides none. Frame photos inside sharp-cornered (`border-radius: 12px`) or diagonal-accented containers with a `3px solid #F2B729` gold border (`object-fit: cover`; `object-position: center 20%` for portraits) and zero blurred shadow.
- **Logos, Charts & UI Screenshots:** Place tournament standings, game notation tables, and federation logos inside crisp `#FFFFFF` or `#F4F3F1` cards (`border: 2px solid #1E1D1B`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD2` Hacker Console Drift:** Stay strictly in warm tournament charcoal (`#1E1D1B`) + golden amber (`#F2B729`) + crisp white chessboard geometry — never neon green or monospace code styling.
- **No `K3` Glassmorphism or Blurred Glows:** Keep angular amber wedges and chessboard squares razor-sharp and flat.
- **No `SD3` Reflexive Dividers:** Let dark/light slide alternation and gold accent wedges structure the narrative.

## Checklist

- [ ] Are all palette tokens faithful to **Grandmaster Gambit** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
