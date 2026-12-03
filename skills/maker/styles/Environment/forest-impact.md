# Forest Impact

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAF7yBW_g94/

## Visual Identity & Material World

- **Best for:** Environmental science lectures, climate-impact briefings, conservation education, and Earth Day classroom decks.
- **Material lineage:** Deep forest-green classroom-editorial board layered with warm cream typography and folded paper-cut Earth and landscape cutouts.
- **Signature motifs:** Oversized blue-and-sage paper-cut Earth globe, stylized `#F2F0D8` cream clouds anchored to corners, folded chevron landscape cutouts (pines, mountains, hydro dam, solar panels), and 3-color recycling emblems.

## Color System (WCAG AA Verified)

- **Canvas:** #0E3B1E (Deep Forest Green)
- **Surfaces:** #144B27 (Unified Tonal Forest Surface — open canvas without heavy boxes) and #19592F subtle callout bands
- **Ink / Typography:** #F2F0D8 (Warm Cream Primary Text — 11.4:1 on forest green), #EBC01A (Golden Yellow display highlights — 9.1:1)
- **Accents:** #EBC01A (Golden Yellow), #4DA6E8 (Sky Blue), #4B9B3A (Leaf Green)
- **Contrast Floor:** `#F2F0D8` on `#0E3B1E` (`11.4:1`), `#EBC01A` on `#0E3B1E` (`9.1:1`), `#0E3B1E` on `#F2F0D8` (`11.4:1`).

## Typography

- **Display / Slide Headlines:** 'Montserrat' (800, bold geometric ALL-CAPS cover & Title Case interior headings with crisp dark drop shadow) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/700, crisp geometric sans with bold lead-in terms, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked Earth, forest canopy, or renewable-energy landscape photos locally in `./outputs/html/assets/` even when the user provides none. Mask photos into clean rounded rectangles or circular globe frames (`border: 3px solid #EBC01A`, `object-fit: cover`) beside open-canvas text.
- **Logos, Charts & UI Screenshots:** Render environmental diagrams and science metrics directly on `#144B27` dark forest panels with `#F2F0D8` cream strokes and `#EBC01A` gold highlights (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Include recognizable Earth globe contours, mountain/pine silhouettes, stylized cream clouds, and clean-energy icons — never generic dark-mode dashboard widgets.
- **Open Canvas Discipline:** Keep interior slides breathable on `#0E3B1E` forest green without enclosing every bullet in heavy card borders.
- **No Neon Cyber Glows:** Keep `#EBC01A` gold and `#4DA6E8` sky blue matte and flat like cut construction paper.

## Checklist

- [ ] Are all palette tokens faithful to **Forest Impact** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
