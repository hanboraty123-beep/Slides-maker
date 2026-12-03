# Olive Pitch

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAHJic9CCPc/

## Visual Identity & Material World

- **Best for:** Soccer/football training academies, club profiles, match tactics, and community athletics decks.
- **Material lineage:** Pale sage-cream club handbook with deep olive-green blocky display type, pitch-green & stadium-cobalt accents, and arch-top photo frames.
- **Signature motifs:** Perimeter isometric soccer pitch/stadium vector accents; signature 3-column arch/pill-top (`border-radius: 999px 999px 16px 16px`) team/player photo frames; clean 2-column club overview layouts.

## Color System (WCAG AA Verified)

- **Canvas:** #F4F4D8 (Pale Sage-Cream / Butter-Beige)
- **Surfaces:** #FFFFFF (Crisp White cards & arch frames), #E4E8C0 (Soft Olive-Tint panels), #4A6B1E (Deep Olive-Green accent bars)
- **Ink / Typography:** #263B0E (Deep Forest-Olive body ink — 11.4:1), #4A6B1E (Olive-Green display headlines — 5.7:1), #FFFFFF (on `#4A6B1E` & `#1E50A2` — >= 6.1:1)
- **Accents:** #4A6B1E (Deep Olive Green), #6B9E38 (Pitch Grass Green), #1E50A2 (Stadium Cobalt Blue), #1A1A1A (Ink Linework)
- **Contrast Floor:** `#263B0E` on `#F4F4D8` (`11.4:1`), `#4A6B1E` on `#F4F4D8` (`5.7:1`), `#FFFFFF` on `#1E50A2` (`7.7:1`).

## Typography

- **Display / Slide Headlines:** 'Outfit' (800, blocky heavy geometric display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, clean legible sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked soccer pitch, stadium, or training-drill photos locally in `./outputs/html/assets/` when the user provides none. Frame photos inside signature arch-top (`border-radius: 999px 999px 16px 16px`) or rounded (`border-radius: 20px`) frames with a `3px solid #4A6B1E` olive border (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Place formation diagrams, club crests, and match stats inside crisp `#FFFFFF` cards (`border: 2.5px solid #4A6B1E`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Cream/Terracotta Drift:** Keep the pale sage-cream (`#F4F4D8`) + deep olive (`#4A6B1E`) + stadium cobalt (`#1E50A2`) palette unmistakably pitch-grounded.
- **No Thin Quirky Unreadable Fonts:** Keep subtitles and body copy clean `DM Sans` (`>= 22px`) so text stays crisp at projection distance.
- **No Gradients or Soft Shadows:** Keep all frames and badges flat and matte.

## Checklist

- [ ] Are all palette tokens faithful to **Olive Pitch** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
