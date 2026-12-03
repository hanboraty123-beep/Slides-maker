# Bento Console

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAHBL9m6Nc8/

## Visual Identity & Material World

- **Best for:** Product analytics decks, customer insight reviews, SaaS metrics briefings, and UX research readouts.
- **Material lineage:** Clean desktop SaaS dashboard frame with tactile flat-colored pastel Bento tiles and crisp ink outlines.
- **Signature motifs:** Minimal dark outer bezel frame with crisp rounded interior canvas; asymmetric Bento grid tiles (1.5px dark borders, zero drop shadows); clean inline SVG donut/bar charts and KPI tiles.

## Color System (WCAG AA Verified)

- **Canvas:** #F8F8FA (Cool Off-White workspace) nested cleanly inside a #1C1C1E (Charcoal) outer bezel frame
- **Surfaces:** Flat Bento cards in #FFE169 (Butter Yellow), #BDE0FE (Sky Blue), #DEC2FF (Soft Lavender), #F97316 (Tangerine), and #FFFFFF, all with `1.5px solid #1C1C1E` outlines
- **Ink / Typography:** #1C1C1E (Deep Charcoal on light/pastel cards — >= 11.5:1), #FFFFFF (on #1C1C1E / #F97316 badges)
- **Accents:** #FFE169 (Butter Yellow), #BDE0FE (Sky Blue), #DEC2FF (Lavender), #F97316 (Tangerine Orange)
- **Contrast Floor:** `#1C1C1E` on `#F8F8FA` (`16.3:1`), `#1C1C1E` on `#FFE169` (`13.6:1`), `#1C1C1E` on `#BDE0FE` (`12.4:1`).

## Typography

- **Display / Slide Headlines:** 'Plus Jakarta Sans' (800, tight-tracked geometric sans, sentence/title case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, compact legible UI sans, >= 22px body, >= 18px chart labels) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, non-watermarked customer/team portraits or product-in-context photos (saved locally in `./outputs/html/assets/`) even when the user provides none. Frame photos inside circular avatar clusters (`border-radius: 50%`, `2px solid #1C1C1E`) or rounded Bento tiles (`border-radius: 20px`, `1.5px solid #1C1C1E`, `object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Display software screenshots, analytics tables, and brand logos inside `#FFFFFF` Bento tiles (`border: 1.5px solid #1C1C1E`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `K3` Glassmorphism or Soft Drop Shadows:** Every Bento tile is opaque flat color with a crisp `1.5px solid #1C1C1E` hairline border — zero `backdrop-filter` or diffuse shadows.
- **No Cluttered Fake Chrome:** Keep any dashboard frame minimal and geometric; omit fake interactive search bars or cluttered nav buttons on interior slides (`chrome=none` default).
- **No `SD3` Internal Hairline Clutter:** Separate items inside tiles with whitespace and bold labels, not stacked horizontal rules.

## Checklist

- [ ] Are all palette tokens faithful to **Bento Console** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
