# Cyan Orbit

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAGE0FXaqVw/

## Visual Identity & Material World

- **Best for:** Tech company overviews, SaaS platform launches, telemetry/data stories, and engineering team showcases.
- **Material lineage:** Dark precision optics instrument panel with crisp concentric cyan/indigo/magenta orbital rings and dark-bezel device frames.
- **Signature motifs:** Crisp concentric circular orbital ring arcs (`2px` strokes in `#22D3EE`, `#6D5DFB`, `#E14CE4`); single sharp `#E14CE4` magenta horizontal accent bar beneath cover headline; dark-bezel tablet/smartphone photo frames; SVG circular percentage progress rings (`63%`, `70%`).

## Color System (WCAG AA Verified)

- **Canvas:** #0A0B0E (Deep Obsidian Black)
- **Surfaces:** #141722 (Matte Dark Slate device bezels & cards), #0D2D38 (Deep Teal-Slate section divider panels)
- **Ink / Typography:** #FFFFFF (Pure White — 19.6:1), #D8E2EC (Cool Ice Grey body — 15.1:1)
- **Accents:** #22D3EE (Luminous Cyan), #6D5DFB (Periwinkle Indigo), #E14CE4 (Vivid Magenta accent rule)
- **Contrast Floor:** `#FFFFFF` on `#0A0B0E` (`19.6:1`), `#22D3EE` on `#0A0B0E` (`11.9:1`), `#D8E2EC` on `#0A0B0E` (`15.1:1`).

## Typography

- **Display / Slide Headlines:** 'Space Grotesk' (700, tight-tracked heavy geometric sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp technical sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked startup workspace, collaborative desk flatlay, or team portrait photos locally in `./outputs/html/assets/` when the user provides none. Embed photos inside crisp dark-bezel tablet/card frames (`border-radius: 20px`, `2px solid #22D3EE`, `object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Frame product interfaces, dashboards, and logos inside `#141722` device bezels or clean `#FFFFFF` cards (`border-radius: 16px`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `C11` Blurry Glow Blobs:** Translate the orbital theme into razor-sharp concentric SVG rings and clean `#0D2D38` solid geometric circles — never smeared radial blur blobs.
- **No `SD2` Hacker Monospace:** Keep typography clean geometric sans (`Space Grotesk` + `DM Sans`), never terminal green monospace.
- **No `SD3` Reflexive Dividers:** Reserve the single `#E14CE4` magenta accent bar strictly for the cover/section hero anchor.

## Checklist

- [ ] Are all palette tokens faithful to **Cyan Orbit** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
