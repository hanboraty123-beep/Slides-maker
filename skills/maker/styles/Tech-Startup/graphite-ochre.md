# Graphite Ochre

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAHV59uTjhQ/

## Visual Identity & Material World

- **Best for:** Hardware & industrial product demos, B2B platform showcases, architectural tech decks, and executive product reviews.
- **Material lineage:** Precision industrial design spec sheet pairing crisp grid-ruled white paper, matte jet-black Bento slabs, and warm amber-ochre studio photography.
- **Signature motifs:** Wide rounded-rectangle (`border-radius: 24px`) warm amber-toned hero photo strip on cover; flat matte-black and light-grey Bento cards with zero shadows; clean numbered list prefixes (`01.`, `02.`, `03.`) only on true ordered steps.

## Color System (WCAG AA Verified)

- **Canvas:** #FFFFFF / #F7F7F7 (Crisp Off-White with ultra-subtle `1px` `#ECECEC` structural gridlines on inner slides), alternating with `#111111` dark accent slides
- **Surfaces:** #111111 (Matte Jet-Black rounded slabs), #F2F2F2 (Warm Light Grey blocks), #FFFFFF clean cards
- **Ink / Typography:** #111111 (Pure Ink on white/grey — 18.8:1), #FFFFFF (on #111111 — 18.8:1), #4A4A4A (secondary support copy — 8.8:1)
- **Accents:** #D49B2A (Warm Amber-Ochre), #7A541C (Burnished Bronze), #111111 (Jet Black)
- **Contrast Floor:** `#111111` on `#FFFFFF` (`18.8:1`), `#FFFFFF` on `#111111` (`18.8:1`), `#4A4A4A` on `#FFFFFF` (`8.8:1`).

## Typography

- **Display / Slide Headlines:** 'Space Grotesk' (700, ultra-bold tight-tracked geometric sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500/700, neutral Swiss sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 3–4 high-quality, non-watermarked warm-lit macro product, hardware, studio architecture, or amber-toned editorial photos locally in `./outputs/html/assets/` when the user provides none. Frame in crisp `border-radius: 24px` containers (`overflow: hidden; object-fit: cover; zero drop shadow`) paired against pure `#FFFFFF` or `#111111` blocks.
- **Logos, Charts & UI Screenshots:** Frame product UI screens, technical schematics, and logos inside crisp `#F7F7F7` or `#FFFFFF` containers (`border: 1.5px solid #111111`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD3` Reflexive Horizontal Rules:** Separate content with black/white surface blocks and generous grid whitespace, not thin grey dividers between every bullet.
- **No `SD4` Tracked Monospace Eyebrows:** Use clean geometric sans metadata only when real context exists (`chrome=none` default).
- **No `K3` Shadows or Glass:** Keep matte-black `#111111` slabs and photo containers completely flat.

## Checklist

- [ ] Are all palette tokens faithful to **Graphite Ochre** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
