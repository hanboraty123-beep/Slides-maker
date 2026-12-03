# Retro Shuttle

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAGzKknSFVA/

## Visual Identity & Material World

- **Best for:** Badminton & racquet club guides, retro athletic branding, sports rules/technique tutorials, and club history decks.
- **Material lineage:** Mid-century 1970s athletic club poster on warm retro beige stock with tall moss-olive arches, cream starbursts, and saddle-brown italic accents.
- **Signature motifs:** Asymmetric 2-column cover pairing bottom-left stacked condensed title with a tall right-side olive arch (`border-radius: 999px 999px 0 0`), cream 8-point retro starbursts, and partial ring arcs; vertical timeline steps beside rounded olive blocks.

## Color System (WCAG AA Verified)

- **Canvas:** #EFE1CC (Warm Retro Beige)
- **Surfaces:** #738D3E (Muted Moss-Olive tall arches & rounded pill containers), #FAF6F0 (Soft Ivory starbursts & clean data cards)
- **Ink / Typography:** #5A3114 (Deep Saddle-Brown on beige/ivory — 8.6:1), #4C6024 (Deep Moss-Olive display headlines — 5.3:1), #FAF6F0 (on `#4C6024` / `#5A3114` arches — >= 6.4:1)
- **Accents:** #738D3E (Moss Olive Green), #7A431D (Warm Saddle Brown), #FAF6F0 (Retro Ivory), #1C1C1C (Shuttlecock Band Charcoal)
- **Contrast Floor:** `#5A3114` on `#EFE1CC` (`8.6:1`), `#4C6024` on `#EFE1CC` (`5.3:1`), `#FAF6F0` on `#4C6024` (`6.7:1`).

## Typography

- **Display / Slide Headlines:** 'Oswald' (700, narrow condensed bold ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, with bold italic subtitles in `#5A3114`, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked badminton/racquet action, court smash, or athletic training photos locally in `./outputs/html/assets/` when the user provides none. Crop photos inside tall signature arch frames (`border-radius: 999px 999px 20px 20px`) or rounded pills (`border-radius: 28px`, `object-fit: cover`; `object-position: center 20%` for portraits) with zero blurred drop shadow.
- **Logos, Charts & UI Screenshots:** Place court dimension diagrams, tournament brackets, and club logos inside `#FAF6F0` ivory rounded cards (`border: 2px solid #5A3114`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Generic Serif/Terracotta Drift:** Keep the condensed ALL-CAPS `Oswald` sports typography + moss-olive (`#738D3E`) + saddle-brown (`#5A3114`) retro-athletic identity crisp and distinct.
- **Contrast Calibration:** Use `#4C6024` / `#5A3114` for body text and dark arches so all text clears `>= 5.3:1` WCAG AA.
- **No Gradients or Blur:** Every arch, starburst, and pill block is flat matte retro print.

## Checklist

- [ ] Are all palette tokens faithful to **Retro Shuttle** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
