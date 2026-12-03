# Varsity Doodle

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAGg_E-HQ3I/

## Visual Identity & Material World

- **Best for:** Sports club orientations, intramural league signups, youth athletics programs, and campus recreation decks.
- **Material lineage:** Warm cream campus athletic notebook framed by olive-brown ink doodles with dusty rose and pastel sky fills.
- **Signature motifs:** Centered open reading zone framed along the outer perimeter by hand-drawn flat vector sports doodles (balls, gear, 4-point sparkle stars, motion squiggles) in thick `#4A3B1E` ink.

## Color System (WCAG AA Verified)

- **Canvas:** #FAF8F3 (Warm Cream Paper)
- **Surfaces:** #E8DFD1 (Warm Sand highlight slabs), #C3DBE2 (Pastel Sky Blue badges), #D9BEB4 (Soft Rose accents)
- **Ink / Typography:** #4A3B1E (Deep Olive-Brown Ink — 10.6:1), #FAF8F3 (on `#4A3B1E` dark badges)
- **Accents:** #4A3B1E (Olive-Brown Ink), #B89689 (Dusty Rose-Brown), #9BBAC6 (Pastel Sky Blue), #E8DFD1 (Warm Beige)
- **Contrast Floor:** `#4A3B1E` on `#FAF8F3` (`10.6:1`), `#4A3B1E` on `#E8DFD1` (`8.4:1`), `#4A3B1E` on `#C3DBE2` (`7.5:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, chunky rounded geometric bold display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Barlow Condensed' (600/700 for subheads) + 'DM Sans' (500, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked sports club, team huddle, or campus athletics photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside `border-radius: 24px` containers with a `3.5px solid #4A3B1E` ink border and zero drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Place club logos, schedules, and bracket diagrams inside `#FFFFFF` rounded cards (`border: 3px solid #4A3B1E`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Serif/Terracotta Monoculture:** Keep the chunky rounded `Fredoka` display type and olive-brown + dusty-rose + pastel-sky ink palette playful and varsity-authentic.
- **No Gradients or Blur:** Every fill is flat pastel ink with crisp `#4A3B1E` linework.
- **Respect `.main-frame`:** Keep perimeter doodles strictly in outer margins so body copy stays spacious and uncluttered.

## Checklist

- [ ] Are all palette tokens faithful to **Varsity Doodle** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
