# Prism Launch

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAG8ZihLc-k/

## Visual Identity & Material World

- **Best for:** SaaS product demos, Series A/B feature launches, mobile/web app showcases, and GTM decks.
- **Material lineage:** Airy architectural light-mode product launch deck pairing crisp porcelain surfaces with a bold matte-charcoal KPI slab and structured violet/butter accents.
- **Signature motifs:** Clean device/product showcase frames (smartphone/laptop bezel); high-contrast dark charcoal floating KPI block (`46K+`, `+32%`) anchored beside light content; crisp butter-yellow and charcoal pill tags; 3-column Bento metric strip.

## Color System (WCAG AA Verified)

- **Canvas:** #FAFAFC (Porcelain Off-White) with subtle structured corner tint bands in #F3E8FF (Soft Lavender) and #FEF3C7 (Warm Cream)
- **Surfaces:** #FFFFFF crisp bordered cards (`1.5px solid #E4E4E7`), #18181B (Matte Charcoal) dark contrast KPI slab, #7C3AED (Electric Violet) highlight panel
- **Ink / Typography:** #18181B (Charcoal Ink on light — 17.4:1), #FFFFFF (on #18181B / #7C3AED — >= 5.7:1)
- **Accents:** #7C3AED (Electric Violet), #FDE68A (Butter Yellow pill), #A3E635 (Crisp Lime indicator), #18181B (Obsidian Charcoal)
- **Contrast Floor:** `#18181B` on `#FAFAFC` (`17.4:1`), `#FFFFFF` on `#18181B` (`17.7:1`), `#FFFFFF` on `#7C3AED` (`5.7:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, crisp tight-tracked grotesque sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500/700, clean product sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked SaaS workspace, hardware device, or modern founder/product photos locally in `./outputs/html/assets/` when the user provides none. Frame photography inside `border-radius: 24px` clean containers (`border: 1.5px solid #E4E4E7`, `object-fit: cover`; `object-position: center 20%` for portraits) with zero heavy drop shadow.
- **Logos, Charts & UI Screenshots:** Display live app UI screenshots inside crisp `#18181B` device bezels or `#FFFFFF` framed containers (`object-fit: contain`, `12px` inner padding).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No Generic `C11` Blurry Neon Orbs or Purple-Blue Diagonal Gradients:** Keep pastel lavender (`#F3E8FF`) and cream (`#FEF3C7`) accents strictly as clean, crisp architectural surfaces — never smeared radial AI blobs.
- **No `K3` Frosted Glassmorphism:** Use solid `#FFFFFF` and `#18181B` panels with crisp contrast instead of translucent blur cards.
- **No `SD5` Single-Word Gradient Headlines:** Keep display headlines solid `#18181B` (never `bg-clip-text`).

## Checklist

- [ ] Are all palette tokens faithful to **Prism Launch** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
