# Eco Cutout

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAGm3wPoUFg/

## Visual Identity & Material World

- **Best for:** Climate awareness talks, school/community sustainability workshops, recycling drives, and renewable-energy explainers.
- **Material lineage:** Textured cut-paper eco-collage combining warm cream paper with tilted label tape strips and crisp paper-cut ecological illustrations.
- **Signature motifs:** Oversized 3-arrow recycling symbol filled with pine trees, wind turbines, solar panels, hydroelectric dam, tilted colored tape strips (`#488B07`, `#4EA7E2`, `#ED8C1A`), 8-spoke asterisks, and 4-dot chains.

## Color System (WCAG AA Verified)

- **Canvas:** #FDFBF0 (Warm Cream Paper)
- **Surfaces:** #FFFFFF crisp cutout sheets; tilted label strips in #488B07 (Leaf Green), #4EA7E2 (Sky Blue), and #ED8C1A (Warm Orange)
- **Ink / Typography:** #244A04 (Deep Pine Ink on cream — 10.6:1), #FFFFFF (on `#488B07` and `#1E5C8A` solid tape strips)
- **Accents:** #488B07 (Leaf Green), #4EA7E2 (Sky Blue), #F0C619 (Sun Yellow), #ED8C1A (Tangerine Orange)
- **Contrast Floor:** `#244A04` on `#FDFBF0` (`10.6:1`), `#FFFFFF` on `#3C7308` (`5.6:1`), `#1A2E05` on `#F0C619` (`10.8:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, chunky cut-paper display sans, slightly tilted with colored backing blocks) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Quicksand' (600/700, friendly rounded sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked renewable-energy, pine forest, or recycling community photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside slightly tilted (`-2deg` to `2deg`) `#FFFFFF` cut-paper cards with `3px solid #3C7308` borders and `6px 6px 0 #F0C619` offset blocks (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place eco-impact charts, emissions breakdowns, and partner logos inside flat `#FFFFFF` cards (`border: 3px solid #3C7308`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Always render recognizable ecological props (3-arrow recycling emblem, wind turbine blades, solar panel grid, pine trees, sun) rather than abstract green circles or generic KPI boxes.
- **No Glossy 3D or SaaS Glass:** Keep cut-paper edges crisp, matte, and flat with bold solid-color tape strips.
- **Contrast Floor:** Use `#244A04` deep pine ink on `#FDFBF0` cream (`10.6:1`) and dark `#1A2E05` ink on `#F0C619` sun yellow (`10.8:1`).

## Checklist

- [ ] Are all palette tokens faithful to **Eco Cutout** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
