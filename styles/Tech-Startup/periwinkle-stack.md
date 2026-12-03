# Periwinkle Stack

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAGeoPoMxZY/

## Visual Identity & Material World

- **Best for:** Cloud infrastructure startups, developer tools, DevOps architecture, and engineering team introductions.
- **Material lineage:** Monochrome blueprint-meets-hardware manual on solid sky-periwinkle paper with deep midnight-indigo ink and isometric server line art.
- **Signature motifs:** Monochrome-blue flat palette with zero gradients or shadows; asymmetric two-zone splits pairing clean left typography with isometric vector server racks, circuit nodes, and sharp-cornered cobalt cards.

## Color System (WCAG AA Verified)

- **Canvas:** #A8CAFF (Solid Sky Periwinkle Blue)
- **Surfaces:** #4E7EFF (Cornflower Cobalt flat sharp-cornered cards) and #FFFFFF (Crisp White hardware/diagram highlights)
- **Ink / Typography:** #0A0838 (Deep Midnight Indigo on periwinkle/white — 11.4:1), #FFFFFF (on #0A0838 / #4E7EFF)
- **Accents:** #4E7EFF (Cornflower Cobalt), #0A0838 (Midnight Indigo), #FFFFFF (Pure White)
- **Contrast Floor:** `#0A0838` on `#A8CAFF` (`11.4:1`), `#0A0838` on `#FFFFFF` (`18.9:1`), `#FFFFFF` on `#0A0838` (`18.9:1`).

## Typography

- **Display / Slide Headlines:** 'Space Grotesk' (700, bold tight-tracked geometric sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, crisp technical sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked engineering team headshots, data-center/hardware photos, or office photos locally in `./outputs/html/assets/` even when the user provides none. Frame inside sharp-cornered (`border-radius: 0`) `#4E7EFF` cobalt mats with `2.5px solid #0A0838` ink borders (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Place architecture diagrams, terminal outputs, and logos inside crisp `#FFFFFF` sharp-cornered frames (`2px solid #0A0838`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD2` Dark Terminal Cliché:** Stay proudly in bright sky-periwinkle (`#A8CAFF`) daylight with deep indigo (`#0A0838`) ink — never drift to black hacker screens.
- **No Gradients, Blur, or Rounded SaaS Shadows (`K2`/`K3`):** Every card and frame has crisp sharp corners (`border-radius: 0`) and flat ink fills.
- **No `SD3` Hairline Clutter:** Use solid `#4E7EFF` and `#FFFFFF` contrast blocks instead of thin divider rules.

## Checklist

- [ ] Are all palette tokens faithful to **Periwinkle Stack** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
