# Midnight Telemetry

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAHRYOt73qQ/

## Visual Identity & Material World

- **Best for:** Enterprise SaaS pitches, CRM/platform overviews, B2B tech decks, and cloud transformation briefings.
- **Material lineage:** Precision enterprise aerospace/telemetry manual alternating deep midnight navy and crisp ice-white surfaces with electric sky-blue data highlights.
- **Signature motifs:** Clean diagonal geometric blue-to-navy architectural sweep on cover; 50/50 edge-to-edge split photo + content slides; 3-column tabular KPI callouts (`42%`, `18 hrs`); 4-column numbered process strips with thin-stroke circular icons.

## Color System (WCAG AA Verified)

- **Canvas:** Alternates between #040E28 (Deep Midnight Navy) and #F7F9FC (Crisp Ice White)
- **Surfaces:** #122A54 (Slate Navy cards with `1.5px solid #3B82F6` crisp rim on dark slides); #EDF2F8 / #FFFFFF cards on light slides
- **Ink / Typography:** #FFFFFF / #DCE8FA on #040E28 (>= 14.5:1); #0B1938 / #334155 on #F7F9FC (>= 10.1:1)
- **Accents:** #3B82F6 (Electric Sky Blue), #60A5FA (Ice Cyan highlights), #040E28 (Midnight Navy)
- **Contrast Floor:** `#FFFFFF` on `#040E28` (`18.9:1`), `#0B1938` on `#F7F9FC` (`16.7:1`), `#60A5FA` on `#040E28` (`7.3:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, crisp tight-leading geometric sans, bold uppercase cover + sentence-case interior titles) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500/700, clean enterprise sans with tabular numerals, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 3–4 high-quality, non-watermarked corporate tech, laptop analytics, modern office, or engineering collaboration photos locally in `./outputs/html/assets/` when the user provides none. Place photos in clean borderless 50/50 edge-to-edge split panels or `border-radius: 16px` crisp frames (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Frame CRM/dashboard screenshots, architecture diagrams, and client logos inside crisp `#FFFFFF` containers (`border-radius: 14px`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `K3` Translucent Glassmorphism:** Use solid opaque `#122A54` slate-navy cards on dark slides and `#EDF2F8` cards on light slides — never `backdrop-filter: blur`.
- **No `SD5` Gratuitous Colored Headline Words:** Highlight at most one functional KPI figure or key metric, not random decorative words.
- **No `SD3` Reflexive Dividers:** Use alternating dark/light slide grounds and clean card spacing instead of faint horizontal rules.

## Checklist

- [ ] Are all palette tokens faithful to **Midnight Telemetry** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
