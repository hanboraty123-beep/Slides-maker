# Cyber Wireframe

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAGcWb5Rosg/

## Visual Identity & Material World

- **Best for:** VR/AR showcases, spatial computing, gaming tech, robotics, and frontier hardware presentations.
- **Material lineage:** Precision laser-etched dark optical chassis with crisp electric-cyan wireframe geometry, magenta halftone corners, and wide sci-fi display lettering.
- **Signature motifs:** Crisp electric-cyan corner wireframe triangles; magenta halftone dot-matrix corner accents; diagonal deep-plum architectural light band; arched and sharp wireframe photo cutouts.

## Color System (WCAG AA Verified)

- **Canvas:** #07070E (Pitch Obsidian)
- **Surfaces:** #111120 (Deep Midnight panels with `1.5px solid #38BDF8` wireframe borders), crisp `#FFFFFF` solid CTA/title pill badges
- **Ink / Typography:** #FFFFFF (Pure White — 19.8:1), #E2E8F0 (Ice Grey body — 16.5:1), #07070E (on `#FFFFFF` pill badges)
- **Accents:** #38BDF8 (Electric Cyan wireframes), #D946EF (Magenta-Violet halftone & ribbons), #7B287D (Deep Plum diagonal band)
- **Contrast Floor:** `#FFFFFF` on `#07070E` (`19.8:1`), `#E2E8F0` on `#07070E` (`16.5:1`), `#07070E` on `#FFFFFF` (`19.8:1`).

## Typography

- **Display / Slide Headlines:** 'Orbitron' (700/800, wide futuristic geometric ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean high-legibility body sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked VR/AR, robotics, neon-lit studio hardware, or spatial-tech photos locally in `./outputs/html/assets/` when the user provides none. Frame photography inside arched (`border-radius: 999px 999px 16px 16px`) or crisp rectangular frames with `2px solid #38BDF8` cyan wireframe borders (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place technical UI screens, CAD diagrams, and brand logos inside solid `#111120` or `#FFFFFF` framed containers (`border: 2px solid #38BDF8`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No Muddy Blurry Neon Smears (`C11`):** Keep cyan wireframes and magenta halftone dots razor-sharp (`1.5px–2px` crisp SVG strokes), never heavy blurred neon halos.
- **No Fake Website Nav Chrome (`SD4`):** Omit fake `HOME / ABOUT / MORE` nav bars on slides (`chrome=none` default) so slides read as executive presentations, not web mockups.
- **Readable Body Floor:** Reserve `Orbitron` strictly for short display headlines (`>= 44px`); always set body copy in `DM Sans` (`>= 22px`) for effortless reading.

## Checklist

- [ ] Are all palette tokens faithful to **Cyber Wireframe** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
