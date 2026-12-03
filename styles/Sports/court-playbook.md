# Court Playbook

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAHJibJGVUE/

## Visual Identity & Material World

- **Best for:** Basketball coaching clinics, team strategy playbooks, tournament schedules, and youth league presentations.
- **Material lineage:** Warm cream vintage coaching playbook with espresso-brown condensed display type, basketball-orange accents, and overhead hardwood court linework.
- **Signature motifs:** Centered playbook title framed by clean flat vector court elements (overhead basketball court key/half-court diagram, whistle, basketballs, jersey markers); flat warm-sand coaching cards with zero gradients.

## Color System (WCAG AA Verified)

- **Canvas:** #F7EDE2 (Warm Cream / Soft Peach-Beige)
- **Surfaces:** #FFF9F5 (Crisp Off-White playbook cards), #F2E0CE (Warm Sand panels), #3B2F1E (Espresso accent headers)
- **Ink / Typography:** #3B2F1E (Deep Espresso-Brown — 11.7:1), #FFF9F5 (on `#3B2F1E` / `#C8102E` badges — >= 5.3:1)
- **Accents:** #F58220 (Basketball Orange), #D94E28 (Burnt Terracotta), #C8102E (Crimson Red), #FDB927 (Court Gold)
- **Contrast Floor:** `#3B2F1E` on `#F7EDE2` (`11.7:1`), `#3B2F1E` on `#FDB927` (`8.6:1`), `#FFF9F5` on `#C8102E` (`5.3:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, heavy playful rounded-bold display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, clean legible coaching sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked basketball court, huddle, or coaching photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside `border-radius: 20px` containers with a `3px solid #3B2F1E` border and `6px 6px 0 #F58220` flat orange offset shadow (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place tactical court X/O diagrams, roster tables, and team logos inside `#FFF9F5` cards (`border: 2.5px solid #3B2F1E`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Editorial Serif Drift:** Keep the chunky rounded `Fredoka` playbook display type and vibrant orange/gold/crimson sports accents energetic and athletic.
- **No Gradients or Blur:** Every shape and court line is crisp flat vector ink.
- **Clean Reading Zone:** Keep perimeter illustrations strictly outside `.main-frame` so plays and rosters breathe.

## Checklist

- [ ] Are all palette tokens faithful to **Court Playbook** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
