# Coastal Eco

> **Theme:** `Environment` · **Reference Template:** https://www.canva.com/templates/EAHLI9d88R0/

## Visual Identity & Material World

- **Best for:** World Environment Day events, marine conservation talks, coastal clean-tech briefings, and youth eco-activism decks.
- **Material lineage:** Ink-outlined watercolor coastal storybook alternating warm ivory sky/land slides with saturated ocean-teal underwater marine slides.
- **Signature motifs:** Warm `#F8F7F0` ivory sky alternating with `#1382B2` deep ocean-teal marine slides, `#FFFFFF` rounded-pill callout cards with thin `#1382B2` borders, wind turbines, sailboats, eco-green hills, recycling arrows, and marine wildlife.

## Color System (WCAG AA Verified)

- **Canvas:** #F8F7F0 (Warm Ivory Sky) alternating with #1382B2 (Deep Ocean Teal)
- **Surfaces:** #FFFFFF (White Rounded-Pill Callout Cards with `2px solid #1382B2` border)
- **Ink / Typography:** #1B3B4B (Deep Marine Slate on ivory & white pills — 11.2:1), #FFFFFF (on `#1382B2` ocean teal — 4.6:1)
- **Accents:** #0E89BD (Ocean Cerulean), #6DBE45 (Fresh Eco Green), #E8B84B (Sun Sand Gold)
- **Contrast Floor:** `#1B3B4B` on `#F8F7F0` (`11.2:1`), `#1B3B4B` on `#FFFFFF` (`11.9:1`), `#FFFFFF` on `#0F6E99` (`5.6:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, chunky friendly rounded display sans — Title/lowercase playful feel) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'Quicksand' (600/700, clean rounded geometric sans inside bordered white pills, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked coastal, wind-farm, or ocean-conservation photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside rounded `24px` pill-cornered cards with `3px solid #1382B2` borders (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place ocean-conservation stats and partner logos inside `#FFFFFF` rounded-pill cards (`border: 2px solid #1382B2`, `16px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Include recognizable coastal and clean-energy props (wind turbines, sailboat, green rolling hills, ocean waves, whale/fish, recycling arrows) — never abstract corporate blobs.
- **Alternating Polarity Rhythm:** Alternate ivory land/sky slides with deep ocean-teal marine slides for unmistakable pacing.
- **Contrast Floor:** Use `#0F6E99` or `#1382B2` with `#FFFFFF` bold headings (`>= 4.6:1`) and place body copy inside crisp `#FFFFFF` pill cards.

## Checklist

- [ ] Are all palette tokens faithful to **Coastal Eco** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
