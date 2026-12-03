# Crimson Lantern

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHcdrWE3zU/

## Visual Identity & Material World

- **Best for:** Lunar New Year celebrations, East Asian cultural festivals, heritage galas, and traditional-arts storytelling.
- **Material lineage:** Festive imperial-crimson ceremonial board framed by metallic-gold Chinese corner lattice fretwork, hanging lanterns, plum blossom branches, and circular gold medallions.
- **Signature motifs:** Rich `#B31004` crimson & `#8F0902` deep burgundy grounds, `#D9A434` gold Chinese corner lattice fretwork, hanging red-and-gold paper lanterns with tassels, plum blossom branches, circular gold medallions, and zodiac emblems.

## Color System (WCAG AA Verified)

- **Canvas:** #B31004 (Festive Imperial Crimson) / #8F0902 (Deep Burgundy)
- **Surfaces:** #8F0902 (Deep Burgundy Framed Panels) and #F6DF9A (Champagne-Gold Accent Chips)
- **Ink / Typography:** #FBEBC2 (Ivory Gold on crimson — 8.4:1), #6B0702 (Deep Crimson on champagne gold — 8.1:1)
- **Accents:** #F6DF9A (Champagne Gold), #D9A434 (Metallic Gold), #FBEBC2 (Ivory Gold)
- **Contrast Floor:** `#FBEBC2` on `#B31004` (`8.4:1`), `#FBEBC2` on `#8F0902` (`11.2:1`), `#6B0702` on `#F6DF9A` (`8.1:1`).

## Typography

- **Display / Slide Headlines:** 'Cinzel' (700, flared classical Roman serif ALL-CAPS / Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean geometric sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked Lunar New Year lantern, festival, or calligraphy-heritage photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside circular gold medallions or thin `2px solid #D9A434` double-lined gold borders (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place cultural schedules, 12-zodiac grids, and event details inside `#8F0902` deep burgundy framed panels bordered in `#D9A434` gold (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Include unmistakable ceremonial details — corner Chinese lattice fretwork, hanging tasseled lanterns, plum blossom branches, and circular gold medallions — never bare red slides.
- **No Neon Pink or Cold Greys:** Keep every surface strictly imperial crimson, deep burgundy, champagne gold, and ivory.
- **Contrast Floor:** Set body copy in `#FBEBC2` ivory-gold on `#8F0902`/`#B31004` (`>= 8.4:1`) and `#6B0702` deep crimson inside `#F6DF9A` gold chips (`8.1:1`).

## Checklist

- [ ] Are all palette tokens faithful to **Crimson Lantern** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
