# Marigold Pitch

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAHOh2LVa0Q/

## Visual Identity & Material World

- **Best for:** Consumer startup pitch decks, energetic founder stories, product launches, and playful SaaS roadmaps.
- **Material lineage:** Vibrant 1970s-meets-modern riso/editorial poster color-blocking with flared display serifs and bold flat-color slides.
- **Signature motifs:** Full-bleed rotating flat color-block canvases; compact rounded top pill accent bar; oversized looping flat ribbon squiggles and corner fan-leaf botanical shapes; flat isometric tech illustrations.

## Color System (WCAG AA Verified)

- **Canvas:** #FFD800 (Golden Marigold cover) rotating with #1248F5 (Cobalt), #FFFFFF (Crisp White), #268000 (Leaf Green), and #7C3206 (Rich Rust)
- **Surfaces:** #FFFFFF top search-pill bar, #268000 / #FFD800 flat content slabs, zero blurred shadows
- **Ink / Typography:** #5E2C04 (Deep Espresso-Brown on yellow/white — 10.1:1), #FFFFFF (on cobalt/green/rust — >= 7.2:1)
- **Accents:** #1248F5 (Cobalt Blue), #268000 (Leaf Green), #FFD800 (Marigold Yellow), #5E2C04 (Espresso Ink)
- **Contrast Floor:** `#5E2C04` on `#FFD800` (`9.6:1`), `#FFFFFF` on `#1248F5` (`6.9:1`), `#FFFFFF` on `#268000` (`5.1:1`).

## Typography

- **Display / Slide Headlines:** 'Fraunces' (800, ALL-CAPS flared display serif, tight tracking) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Plus Jakarta Sans' (500/700, clean geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked startup team, workspace, or product-in-hand photos (saved locally in `./outputs/html/assets/`) even when the user provides none. Frame photos inside crisp `border-radius: 24px` containers with a `3px solid #5E2C04` border and zero blurred drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Frame logos, UI screens, and product mockups inside clean `#FFFFFF` rounded cards (`border-radius: 20px`, `2.5px solid #5E2C04`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Cream/Terracotta Drift:** Keep the saturated marigold (`#FFD800`), cobalt (`#1248F5`), and leaf-green (`#268000`) flat color blocks bold and crisp.
- **No Gradients or Glassmorphism (`K3`):** Every surface is opaque flat ink; never use translucent blur cards or rainbow gradients.
- **No `SD3` / `SD4`:** Separate agenda items via solid pill badges or generous whitespace, never hairline grey dividers or tracked monospace eyebrows.

## Checklist

- [ ] Are all palette tokens faithful to **Marigold Pitch** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
