# Cobalt Acid

> **Theme:** `Tech-Startup` · **Reference Template:** https://www.canva.com/templates/EAHKGSYQlMY/

## Visual Identity & Material World

- **Best for:** Bold data stories, startup traction decks, analytics reviews, and high-energy growth presentations.
- **Material lineage:** Swiss-poster high-contrast screenprint alternating deep royal cobalt and electric acid yellow with massive condensed headlines.
- **Signature motifs:** Typographic poster cover with zero clutter; alternating navy/yellow slide rhythm; asymmetric 2-column split grids; crisp curly hand-drawn doodle arrows pointing to key metrics or rounded photo cards.

## Color System (WCAG AA Verified)

- **Canvas:** Alternates between #16337E (Deep Royal Navy) and #F2E600 (Acid Yellow)
- **Surfaces:** #16337E, #F2E600, and crisp #FFFFFF contrast blocks (zero gradients)
- **Ink / Typography:** #F2E600 / #FFFFFF on #16337E (>= 10.4:1); #111111 / #16337E on #F2E600 (>= 10.2:1)
- **Accents:** #F2E600 (Acid Yellow), #16337E (Royal Navy), #FFFFFF (Chalk White), #111111 (Ink Black)
- **Contrast Floor:** `#F2E600` on `#16337E` (`10.4:1`), `#111111` on `#F2E600` (`15.7:1`), `#FFFFFF` on `#16337E` (`11.6:1`).

## Typography

- **Display / Slide Headlines:** 'Anton' (400, massive ultra-condensed ALL-CAPS display sans, 0.94 line-height) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, crisp geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively source 2–4 high-quality, non-watermarked startup collaboration, engineering team, or celebratory workplace photos locally in `./outputs/html/assets/` when the user provides none. Crop photos inside `border-radius: 20px` flat frames (`overflow: hidden; object-fit: cover; object-position: center 20%` for portraits) with zero blurred shadow; pair with a single crisp `#FFFFFF` or `#111111` vector arrow accent.
- **Logos, Charts & UI Screenshots:** Place product dashboards, charts, and logos inside crisp `#FFFFFF` containers (`border-radius: 16px`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD2` Dark-Console Drift:** Never add terminal monospace prompts, neon glows, or dark grey SaaS cards — keep the royal navy (`#16337E`) and acid yellow (`#F2E600`) flat and poster-sharp.
- **No `SD3` Reflexive Dividers:** Let stark color-block contrast and massive condensed headlines establish hierarchy instead of `1px` grey rules.
- **No `K2` Identical 3-Card Grids:** Vary between full-bleed typographic covers, asymmetric photo splits, and big-stat callouts.

## Checklist

- [ ] Are all palette tokens faithful to **Cobalt Acid** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
