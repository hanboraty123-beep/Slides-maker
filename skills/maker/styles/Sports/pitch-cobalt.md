# Pitch Cobalt

> **Theme:** `Sports` · **Reference Template:** https://www.canva.com/templates/EAGq2SOt5Cc/

## Visual Identity & Material World

- **Best for:** Football/soccer presentations, matchday briefings, sports history decks, and energetic youth club showcases.
- **Material lineage:** Vibrant cobalt stadium sky over a sweeping pitch-green horizon with broadcast viewfinder brackets and tilted ticket badges.
- **Signature motifs:** Full-bleed cobalt sky + curved green pitch horizon; crisp white camera viewfinder corner brackets (`┌` `┐`); tilted `#F7F8EF` ticket-style callout badges; dashed curved trajectory arcs on interior slides.

## Color System (WCAG AA Verified)

- **Canvas:** #1661E8 (Vibrant Cobalt Sky Blue) paired with a sweeping #48BA72 (Pitch Green) lower horizon band
- **Surfaces:** #F7F8EF (Warm Off-White tilted ticket/sticker cards with `2.5px solid #0F172A` ink borders), #0F2F7A (Deep Navy high-contrast content panels)
- **Ink / Typography:** #FFFFFF / #F7F8EF / #F6ED63 on `#1661E8` & `#0F2F7A` (>= 5.1:1); #0F172A (Deep Navy Ink on `#F7F8EF` & `#F6ED63` — >= 15.8:1)
- **Accents:** #F6ED63 (Bright Lemon Yellow), #48BA72 (Pitch Grass Green), #F7F8EF (Ticket Cream), #0F172A (Ink Navy)
- **Contrast Floor:** `#FFFFFF` on `#1661E8` (`5.1:1`), `#F6ED63` on `#0F2F7A` (`10.9:1`), `#0F172A` on `#F7F8EF` (`17.1:1`).

## Typography

- **Display / Slide Headlines:** 'Anton' (400, heavy ALL-CAPS broadcast display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, crisp clean sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked football/soccer stadium, pitch action, or team photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside tilted (`-1.5deg`) or upright `#F7F8EF` polaroid/ticket frames (`border-radius: 16px`, `3px solid #0F172A`, `6px 6px 0 #0F172A` flat shadow, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place tactical formations, league tables, and club crests inside `#F7F8EF` framed cards (`border: 2.5px solid #0F172A`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Contrast Calibration:** Place white/yellow text on `#1661E8` cobalt or `#0F2F7A` deep navy, and `#0F172A` dark ink on `#F7F8EF` / `#48BA72` surfaces so every block exceeds `4.5:1`.
- **No Gradients or Blur:** Keep sky, grass curve, and ticket badges 100% flat layered graphic blocks.
- **No `SD3` Hairline Clutter:** Use tilted cream ticket blocks and viewfinder brackets for structure.

## Checklist

- [ ] Are all palette tokens faithful to **Pitch Cobalt** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
