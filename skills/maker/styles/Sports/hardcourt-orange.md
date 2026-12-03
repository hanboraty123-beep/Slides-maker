# Hardcourt Orange

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAG_fGAFJb4/

## Visual Identity & Material World

- **Best for:** Basketball decks, streetball/tournament hype decks, athletic training clinics, and high-impact sports brand pitches.
- **Material lineage:** Zine-meets-court-poster graphic alternating stark white and vibrant basketball-orange canvases with thick ink borders and monochrome court doodles.
- **Signature motifs:** Centered `#FFFFFF` rounded-rectangle hero slab (`border-radius: 28px`, `4px solid #0D0D0D`) layered over a crisp monochrome perimeter of court lines, hoops, and lightning bolts; bold orange circular ball accents overlapping frame corners.

## Color System (WCAG AA Verified)

- **Canvas:** Alternates between #FFFFFF (Crisp White with monochrome line-art perimeter) and #E95E32 (Vibrant Hardcourt Orange)
- **Surfaces:** #FFFFFF rounded content slabs framed with `4px solid #0D0D0D` heavy black borders; #F4F4F4 subtle graphic panels
- **Ink / Typography:** #0D0D0D (Pure Ink Black on white/orange — 19.4:1 on white, 5.7:1 on orange), #FFFFFF (on `#0D0D0D` solid ink pills)
- **Accents:** #E95E32 (Hardcourt Tangerine Orange), #0D0D0D (Jet Ink), #FFFFFF (Chalk White)
- **Contrast Floor:** `#0D0D0D` on `#FFFFFF` (`19.4:1`), `#0D0D0D` on `#E95E32` (`5.7:1`), `#FFFFFF` on `#0D0D0D` (`19.4:1`).

## Typography

- **Display / Slide Headlines:** 'Anton' (400, tall heavy condensed ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, punchy geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked basketball court, dunk/training action, or arena photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside `border-radius: 20px` containers with `4px solid #0D0D0D` borders and `8px 8px 0 #E95E32` hard orange offset shadows (`object-fit: cover`; optional high-contrast B&W treatment for dramatic court shots).
- **Logos, Charts & UI Screenshots:** Place play diagrams, box scores, and team logos inside `#FFFFFF` cards (`border: 3.5px solid #0D0D0D`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No Gradients or Soft Drop Shadows:** Every border is a hard `4px solid #0D0D0D` ink stroke with zero blur.
- **No `SD3` Hairline Dividers:** Use alternating `#FFFFFF` and `#E95E32` slide grounds and bold black-bordered cards.
- **Contrast Floor:** Always set text on `#E95E32` orange in `#0D0D0D` ink black (`5.7:1`) or inside `#FFFFFF` bordered cards (`19.4:1`) — never white text on orange.

## Checklist

- [ ] Are all palette tokens faithful to **Hardcourt Orange** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
