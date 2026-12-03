# Iridescent Onyx

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAGK7pBdZiw/

## Visual Identity & Material World

- **Best for:** AI/deep-tech company profiles, futuristic brand decks, investor vision pitches, and executive keynotes.
- **Material lineage:** Matte black anodized aluminum paired with crisp sculpted cobalt-violet-magenta metallic ribbons and ultra-clean airy geometric typography.
- **Signature motifs:** Sculpted metallic-ribbon corner anchors (top-right and bottom-left) with crisp SVG contour edges; thin circular donut/progress ring data visuals; rounded-square portrait tiles paired with stepped accent pill captions.

## Color System (WCAG AA Verified)

- **Canvas:** #0D0D12 (Matte Obsidian Black)
- **Surfaces:** #16161F (Elevated Matte Slate panels with crisp `1.5px solid #2A2A3C` borders), stepped cobalt/violet/magenta pill tags
- **Ink / Typography:** #FFFFFF (Pure White headlines — 19.3:1), #D1D5DB (Crisp Cool Grey body — 13.4:1)
- **Accents:** #2D4BFF (Electric Cobalt), #7C3AED (Vibrant Violet), #FF4D8D (Coral-Magenta)
- **Contrast Floor:** `#FFFFFF` on `#0D0D12` (`19.3:1`), `#D1D5DB` on `#0D0D12` (`13.4:1`), `#FFFFFF` on `#2D4BFF` (`5.9:1`).

## Typography

- **Display / Slide Headlines:** 'Outfit' (300/600, airy wide geometric sans with crisp tracking) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean legible dark-mode sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked dark-studio tech, architecture, or dramatic portrait photos locally in `./outputs/html/assets/` when the user provides none. Frame photos in `border-radius: 20px` containers (`border: 1.5px solid #2D4BFF`, `object-fit: cover`; `object-position: center 20%` for portraits) with a crisp solid cobalt or magenta caption pill beneath.
- **Logos, Charts & UI Screenshots:** Display light-mode UI screenshots or logos inside clean `#16161F` or `#FFFFFF` framed containers (`border-radius: 16px`, `16px` padding, `object-fit: contain`) so interface text remains sharp.
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `C11` Blurry CSS Blur Orbs:** Render corner metallic shapes as crisp, sculpted vector ribbon geometry — never `filter: blur(80px)` radial glow blobs.
- **No `K3` Glassmorphism:** Use opaque `#16161F` matte slate panels instead of translucent blurred glass cards.
- **No `SD2` Acid-Green Console Drift:** Keep the palette anchored in matte obsidian + cobalt/violet/coral-magenta with airy `Outfit` typography, never monospace hacker text.

## Checklist

- [ ] Are all palette tokens faithful to **Iridescent Onyx** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
