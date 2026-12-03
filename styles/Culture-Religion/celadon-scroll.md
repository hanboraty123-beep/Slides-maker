# Celadon Scroll

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAGgpcKlnuw/

## Visual Identity & Material World

- **Best for:** Chinese mythology & literature lectures, East Asian history seminars, classical-arts showcases, and museum storytelling.
- **Material lineage:** Airy painted *shan-shui* ink-wash scroll on warm rice paper with misty blue-green mountains, curling *xiangyun* clouds, tiered imperial-teal roofs, and coral-gold accents.
- **Signature motifs:** Warm `#F5F4EE` rice-paper canvas, misty `#D9E5F0` sky-blue & `#98B478` celadon mountain washes, Temple of Heaven tiered `#2B7A78` teal pagoda roofs, curling *xiangyun* clouds, and `#D95B38` vermilion-coral & `#E5A93B` imperial-gold highlights.

## Color System (WCAG AA Verified)

- **Canvas:** #F5F4EE (Warm Textured Rice-Paper Off-White)
- **Surfaces:** #EBF0F4 (Misty Sky-Blue Wash) and #EEF3E8 (Soft Celadon Tint)
- **Ink / Typography:** #314D63 (Deep Slate Blue Display & Body — 8.2:1 on rice paper), #1E5A58 (Deep Imperial Teal — 7.4:1)
- **Accents:** #2B7A78 (Imperial Jade Teal), #D95B38 (Vermilion Coral), #E5A93B (Imperial Gold), #98B478 (Celadon Mountain)
- **Contrast Floor:** `#314D63` on `#F5F4EE` (`8.2:1`), `#1E5A58` on `#F5F4EE` (`7.4:1`), `#FFFFFF` on `#2B7A78` (`5.1:1`).

## Typography

- **Display / Slide Headlines:** 'Cinzel' (600/700, tall classical uppercase serif display) paired with 'Cormorant Garamond' (600 italic cover subtitle) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, light clean sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked classical East Asian pagoda, misty-mountain, or ceramic-art photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside tall scroll-like vertical or circular fan windows with thin `2px solid #2B7A78` jade borders (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Keep historical genealogies and mythological timelines floating gracefully over open `#F5F4EE` rice paper with `#2B7A78` jade rules and `#D95B38` vermilion seals (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Always include recognizable *shan-shui* misty mountain layers, curling *xiangyun* clouds, and tiered teal pagoda architecture — never sterile flat green rectangles.
- **Airy Painted-Scroll Breathing Room:** Leave generous open rice paper around text blocks; never box every paragraph.
- **Contrast Floor:** Use `#314D63` deep slate ink (`8.2:1`) on `#F5F4EE` rice paper so body copy stays crisp.

## Checklist

- [ ] Are all palette tokens faithful to **Celadon Scroll** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
