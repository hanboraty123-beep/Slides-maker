# Sakura Folklore

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHWGXu4aWI/

## Visual Identity & Material World

- **Best for:** Japanese culture & language classes, cherry-blossom festival guides, cultural-exchange talks, and heritage tourism decks.
- **Material lineage:** Airy warm-ivory stationery adorned with corner watercolor sakura branches, mustard-yellow confetti swirls, and crisp flat-vector Japanese cultural props.
- **Signature motifs:** Warm `#FCF6F0` ivory paper, watercolor `#F49CAC` sakura blossom branches tucked into corners, `#BA2213` vermilion torii gate, folding *sensu* fan, *chawan* tea bowl, bonsai, Great Wave crest, and `#F0C14B` mustard curly swirls.

## Color System (WCAG AA Verified)

- **Canvas:** #FCF6F0 (Warm Ivory / Rice-Paper Cream)
- **Surfaces:** #FFFFFF (Clean Open Canvas) and #F7ECE2 (Soft Warm Tint Panels when grouping content)
- **Ink / Typography:** #BA2213 (Vermilion Red Display — 5.7:1 on ivory), #383838 (Charcoal Body — 10.9:1 on ivory)
- **Accents:** #BA2213 (Vermilion Red), #F49CAC (Watercolor Sakura Pink), #1E2B3B (Deep Indigo Navy), #F0C14B (Mustard Gold)
- **Contrast Floor:** `#BA2213` on `#FCF6F0` (`5.7:1`), `#383838` on `#FCF6F0` (`10.9:1`), `#FFFFFF` on `#BA2213` (`6.1:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, warm organic rounded display sans in Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, clean airy humanist sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked Japanese torii-gate, cherry-blossom, or traditional-garden photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside soft `20px` rounded frames with subtle `#F49CAC` sakura-pink or `#BA2213` vermilion accent corners (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Keep cultural vocabulary tables and timelines open on `#FCF6F0` paper with `#BA2213` vermilion bullet markers (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Anchor slides with recognizable Japanese cultural motifs — vermilion torii gate, 5-petal sakura blossoms, folding *sensu* fan, wave crest, and mustard swirls — never generic pink circles.
- **Airy Open-Canvas Rhythm:** Pair one clean text block with one hero cultural prop per interior slide.
- **Contrast Floor:** Never set text in `#F49CAC` light pink on `#FCF6F0` ivory; use `#BA2213` vermilion (`5.7:1`) or `#383838` charcoal (`10.9:1`).

## Checklist

- [ ] Are all palette tokens faithful to **Sakura Folklore** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
