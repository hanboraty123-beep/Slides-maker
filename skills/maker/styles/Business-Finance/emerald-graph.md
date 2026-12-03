# Emerald Graph

> **Theme:** `Business-Finance` · **Reference Template:** https://www.canva.com/templates/EAHDa7ltEPE/

## Visual Identity & Material World

- **Best for:** Financial literacy decks, wealth & budgeting workshops, fintech explainers, and growth-focused corporate reviews.
- **Material lineage:** Green accountant ledger graph paper in rich emerald green with crisp white typography, hollow pill badges, and gold-coin accents.
- **Signature motifs:** Full-bleed square graph-grid emerald canvas; small white halftone dot clusters in opposite corners; hollow `2px solid #FFFFFF` pill subtitle frame; bottom-anchored flat vector finance motifs (gold coins, upward growth arrow, sparkles).

## Color System (WCAG AA Verified)

- **Canvas:** #008744 (Rich Emerald Green — calibrated for WCAG AA white text) with subtle `#007239` `48px` square graph-paper gridlines
- **Surfaces:** #006834 (Deep Forest Emerald solid content panels), #F7F5EA (Warm Ledger Cream highlight cards), crisp `2px solid #FFFFFF` hollow pill badges
- **Ink / Typography:** #FFFFFF (Pure White on emerald — 4.65:1+ for body, 6.9:1 on `#006834` panels), #1C2E24 (Deep Pine Ink on `#F7F5EA` cream cards — 13.8:1)
- **Accents:** #F4CA44 (Coin Gold), #8C5230 (Chestnut Leather), #66C97A (Fresh Mint), #F7F5EA (Ledger Cream)
- **Contrast Floor:** `#FFFFFF` on `#007A3D` (`5.3:1`), `#FFFFFF` on `#006834` (`6.9:1`), `#1C2E24` on `#F7F5EA` (`13.8:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (600/700, warm rounded-bold geometric display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, crisp high-legibility sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked business workspace, architecture, or advisor/team photos locally in `./outputs/html/assets/` even when the user provides none. Mount photos inside crisp `#F7F5EA` cream ledger frames (`border-radius: 20px`, `10px` cream mat border, zero blurred shadow, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place financial tables, charts, and logos inside opaque `#F7F5EA` or `#FFFFFF` rounded cards (`border-radius: 18px`, `20px` padding, `object-fit: contain`) for crystal-clear readability.
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Contrast Calibration:** Use `#007A3D` / `#006834` behind body text (never bright `#00994D` under small white copy) so every text block clears `>= 4.5:1` WCAG AA.
- **No `K3` Glassmorphism or Neon Gradients:** Keep the graph-grid canvas and vector finance shapes completely flat and tactile.
- **No `SD3` Hairline Clutter:** Let the `#006834` and `#F7F5EA` cards organize information cleanly.

## Checklist

- [ ] Are all palette tokens faithful to **Emerald Graph** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
