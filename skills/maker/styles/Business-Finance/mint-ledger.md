# Mint Ledger

> **Theme:** `Business-Finance` · **Reference Template:** https://www.canva.com/templates/EAG7C84dy5Q/

## Visual Identity & Material World

- **Best for:** Economics briefings, personal/corporate finance workshops, quarterly team updates, and friendly investor explainers.
- **Material lineage:** Modern editorial finance workbook framed inside a crisp rounded muted-teal border on cool mint-paper stock.
- **Signature motifs:** Signature rounded-corner `18px` muted-teal outer slide border framing the `#F4F7F6` canvas; asymmetric cover split with bold left typography and clean ink-outlined financial spot illustrations; two-column numbered agendas and flat pill tags.

## Color System (WCAG AA Verified)

- **Canvas:** #F4F7F6 (Pale Cool Mint Paper) framed by an outer `#58A4A0` (Muted Teal) rounded border
- **Surfaces:** #FFFFFF crisp inner cards, #58A4A0 (Teal) and #9EC48F (Sage Green) pill headers, #F9DE6C (Warm Butter Yellow) highlight badges
- **Ink / Typography:** #233638 (Deep Charcoal-Teal on mint/white/yellow — >= 11.4:1), #FFFFFF (on `#233638` / dark teal badges)
- **Accents:** #58A4A0 (Muted Teal), #F9DE6C (Butter Yellow), #9EC48F (Sage Green), #84B85A (Leaf Green)
- **Contrast Floor:** `#233638` on `#F4F7F6` (`12.2:1`), `#233638` on `#F9DE6C` (`10.2:1`), `#FFFFFF` on `#1F5E5B` (`7.3:1`).

## Typography

- **Display / Slide Headlines:** 'Oswald' (700, tall condensed ALL-CAPS display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500/700, clean approachable geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked desk/calculator flat-lay, financial advisor, or executive team portrait photos locally in `./outputs/html/assets/` when the user provides none. Frame photos in crisp `border-radius: 20px` containers with a `2.5px solid #233638` border and zero drop shadow (`object-fit: cover`; `object-position: center 20%` for portraits).
- **Logos, Charts & UI Screenshots:** Place financial charts, spreadsheet excerpts, and company logos inside `#FFFFFF` rounded cards (`border: 2px solid #58A4A0`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Cream/Terracotta Drift:** Keep the cool pale-mint (`#F4F7F6`) + muted teal (`#58A4A0`) + butter yellow (`#F9DE6C`) financial palette crisp and distinct.
- **No `K2`/`K3` Generic SaaS Cards:** Use flat pill headers, clean two-column lists, and the signature teal outer frame instead of shadowed glass cards.
- **Contrast Guardrail:** Use `#233638` dark charcoal-teal ink on `#58A4A0` / `#9EC48F` / `#F9DE6C` pills (or darken teal to `#1F5E5B` when placing `#FFFFFF` text) so every pill exceeds `4.5:1` WCAG AA.

## Checklist

- [ ] Are all palette tokens faithful to **Mint Ledger** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
