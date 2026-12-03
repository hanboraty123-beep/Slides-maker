# Siam Obsidian

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAG7ftNtvjM/

## Visual Identity & Material World

- **Best for:** Modern cultural documentaries, Southeast Asian travel & society decks, architectural showcases, and evening stage keynotes.
- **Material lineage:** Sleek dark-obsidian documentary deck anchored by full-bleed cool-blue temple photography, electric sky-cyan tilted banner pills, and crisp rectangular cultural photo insets.
- **Signature motifs:** Deep `#14181D` obsidian slate canvas, cool-blue `#3B5E82` duotone temple hero backdrop on cover/outro, tilted `#0099FF` electric sky-cyan banner pill, 8-spoke asterisk mark, and rectangular cyan callout strips beside full-color cultural photos.

## Color System (WCAG AA Verified)

- **Canvas:** #14181D (Deep Charcoal / Obsidian Slate)
- **Surfaces:** #1E242B (Dark Slate Cards) and #007ACC / #0099FF (Electric Sky-Cyan Accent Strips & Tilted Pills)
- **Ink / Typography:** #FFFFFF (Pure White Titles — 17.6:1 on obsidian), #C8D3DE (Cool Silver-Grey Body — 12.1:1), #0B1219 (Deep Ink on bright cyan pills — 6.8:1)
- **Accents:** #0099FF (Electric Sky Cyan), #3B5E82 (Duotone Temple Slate Blue)
- **Contrast Floor:** `#FFFFFF` on `#14181D` (`17.6:1`), `#C8D3DE` on `#1E242B` (`10.8:1`), `#0B1219` on `#0099FF` (`6.8:1`).

## Typography

- **Display / Slide Headlines:** 'Oswald' (700, bold condensed ALL-CAPS documentary display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, sleek modern sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked Southeast Asian temple-spire, terraced-landscape, cultural-greeting, and culinary photography locally into `./outputs/html/assets/` across ~75–85% of slides. Use a full-bleed blue-graded temple hero on cover/outro and sharp rectangular full-color inset photos beside cyan accent blocks on interior slides (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Render society/landscape metrics inside `#1E242B` dark cards capped with `#0099FF` cyan accent strips (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Pair authentic architectural/cultural photography with the signature tilted cyan banner pill and 8-spoke emblem — never generic dark tech dashboards.
- **Contrast Floor:** Always place `#0B1219` dark ink inside `#0099FF` bright cyan pills (`6.8:1`) and `#FFFFFF` over dark blue-scrimmed temple photos.
- **No Neon Cyberpunk Clutter:** Keep the cyan accents sharp, documentary, and architectural.

## Checklist

- [ ] Are all palette tokens faithful to **Siam Obsidian** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
