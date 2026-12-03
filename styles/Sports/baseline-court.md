# Baseline Court

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAG5neZzGXk/

## Visual Identity & Material World

- **Best for:** Tennis & racquet-sport decks, athletic brand campaigns, tournament sponsorships, and premium sports editorial decks.
- **Material lineage:** Full-bleed overhead hard-court photography alternating sage clay/grass green and US-Open steel blue with crisp white baseline geometry and optic neon-yellow accents.
- **Signature motifs:** Bold white `4px` V-shaped/baseline court line geometry framing photography; crisp `#FFFFFF` pill tags; optic `#D9E838` circular ball accents; alternating sage-green and steel-blue slide rhythm.

## Color System (WCAG AA Verified)

- **Canvas:** Alternates between #586B43 (Deep Court Sage-Green) and #3E6582 (Hard-Court Steel Blue) with full-bleed court photography
- **Surfaces:** #FFFFFF (Crisp White pill badges & court lines), #2B3322 (Deep Court Charcoal opaque text scrims), #2F4F67 (Deep Steel panels)
- **Ink / Typography:** #FFFFFF (Pure White on court green/steel/scrims — >= 5.7:1), #2B3322 (Deep Charcoal-Green on `#FFFFFF` / `#D9E838` pills — >= 12.1:1)
- **Accents:** #D9E838 (Optic Tennis-Ball Yellow-Green), #FFFFFF (Baseline White), #2B3322 (Court Shadow Ink)
- **Contrast Floor:** `#FFFFFF` on `#586B43` (`5.8:1`), `#FFFFFF` on `#3E6582` (`6.3:1`), `#2B3322` on `#D9E838` (`11.2:1`).

## Typography

- **Display / Slide Headlines:** 'Outfit' (800, extra-bold lowercase geometric display sans with crisp `#2B3322` `6px 6px 0` offset shadow) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, crisp athletic editorial sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** **Photo-Led Style:** Proactively source 4–6 high-quality, non-watermarked overhead tennis court, serving action, racket closeup, or athletic photography locally in `./outputs/html/assets/` when the user provides none. Use full-bleed background photography on the cover (with crisp dark-green `#2B3322` opacity scrim behind live text) and crisp `border-radius: 20px` borderless photo cards (`object-fit: cover`) on interior slides.
- **Logos, Charts & UI Screenshots:** Place sponsor logos, draw brackets, and match stats inside crisp `#FFFFFF` rounded cards (`border-radius: 16px`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No Generic `K3` Blurred Glass Cards:** Keep text panels solid opaque `#2F4F67` / `#3E4F2F` / `#FFFFFF` with crisp `2px` white court-line borders.
- **Contrast Floor:** Calibrate court green (`#586B43`) and steel blue (`#3E6582`) dark enough that white body text always clears `>= 5.5:1` WCAG AA.
- **No Stock Watermarks:** Always download clean, high-resolution, non-watermarked sports photography locally.

## Checklist

- [ ] Are all palette tokens faithful to **Baseline Court** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
