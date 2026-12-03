# Chartreuse Ledger

> **Theme:** `Business-Finance` · **Reference Template:** https://www.canva.com/templates/EAG2rI99diA/

## Visual Identity & Material World

- **Best for:** Modern fintech briefings, personal finance guides, ESG/sustainable finance reports, and clean corporate overviews.
- **Material lineage:** Monochromatic botanical-green editorial stationery on pale chartreuse stock with precision corner-dot hairline frames and deep forest-olive ink.
- **Signature motifs:** Signature `1.5px solid #2E5210` rectangular frame with `8px` circular corner anchor dots; solid `#2E5210` top pill badges; clean monochromatic green flat-outlined financial spot illustrations (bar charts, coins, briefcases).

## Color System (WCAG AA Verified)

- **Canvas:** #E6FBB8 (Soft Pastel Lime / Pale Chartreuse)
- **Surfaces:** #2E5210 (Deep Forest-Olive solid pill headers & contrast slabs), #F4FEE0 (Pale Cream-Lime inner zones), crisp `1.5px solid #2E5210` corner-dot frames
- **Ink / Typography:** #2E5210 (Deep Forest-Olive on chartreuse — 8.7:1), #FFFFFF (on `#2E5210` solid pills — 9.1:1)
- **Accents:** #76C023 (Bright Leaf Green), #4F8C15 (Moss Green), #2E5210 (Deep Forest-Olive)
- **Contrast Floor:** `#2E5210` on `#E6FBB8` (`8.7:1`), `#FFFFFF` on `#2E5210` (`9.1:1`), `#2E5210` on `#F4FEE0` (`9.2:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, crisp bold geometric sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, clean geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked modern office, sustainable business, or leadership portrait photos locally in `./outputs/html/assets/` even when the user provides none. Frame photography inside a sharp `1.5px solid #2E5210` corner-dot box (`border-radius: 12px`, `object-fit: cover`; `object-position: center 20%` for portraits) with zero blurred drop shadow.
- **Logos, Charts & UI Screenshots:** Place financial charts, P&L tables, and brand logos inside clean `#FFFFFF` or `#F4FEE0` boxes bordered with `1.5px solid #2E5210` (`16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD2` Acid-Neon-on-Black Drift:** Stay strictly in bright pastel chartreuse (`#E6FBB8`) with deep forest-olive (`#2E5210`) ink.
- **No `SD3` Reflexive Horizontal Rules:** Use the signature corner-dot outer frame and `#2E5210` pill headers instead of stacked grey dividers.
- **No Gradients or Shadows:** Keep every fill 100% flat monochromatic green.

## Checklist

- [ ] Are all palette tokens faithful to **Chartreuse Ledger** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
