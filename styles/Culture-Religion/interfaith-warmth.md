# Interfaith Warmth

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHThBe50G0/

## Visual Identity & Material World

- **Best for:** Interfaith dialogue talks, religion & society seminars, community outreach decks, and ethics/humanities courses.
- **Material lineage:** Grounded espresso-brown bookends framing airy warm-cream interior spreads with terracotta-brown cards, minimalist interfaith pictograms, and diamond-petal border strips.
- **Signature motifs:** Deep `#221006` espresso cover/closing, `#FAF0E4` warm cream interior, `#F4DEC1` soft apricot & `#764631` terracotta cards, flat minimalist interfaith symbols (crescent & star, yin-yang, Star of David, cross, community silhouettes), and repeating diamond-petal geometric trim.

## Color System (WCAG AA Verified)

- **Canvas:** #221006 (Deep Espresso Cover & Closing) + #FAF0E4 (Warm Cream Interior)
- **Surfaces:** #F4DEC1 (Soft Apricot Cards) and #764631 (Terracotta Brown Accent Panels)
- **Ink / Typography:** #FAF0E4 (Warm Cream on espresso — 15.8:1), #221006 (Espresso on cream & apricot — 15.8:1 / 13.0:1), #FAF0E4 (on terracotta — 6.8:1)
- **Accents:** #764631 (Terracotta Brown), #D9B38C (Warm Sand), #F4DEC1 (Soft Apricot)
- **Contrast Floor:** `#FAF0E4` on `#221006` (`15.8:1`), `#221006` on `#FAF0E4` (`15.8:1`), `#FAF0E4` on `#764631` (`6.8:1`).

## Typography

- **Display / Slide Headlines:** 'Outfit' (600/700, warm rounded geometric sans in Title Case) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, approachable humanist sans, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Moderate:** Proactively auto-source real, non-watermarked community, interfaith-dialogue, historic architecture, and classroom-study photography locally into `./outputs/html/assets/` across ~40–55% of slides. Frame photos in crisp rounded rectangles (`border-radius: 20px`) or clean half-slide splits (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Present comparative faith-and-society frameworks inside `#F4DEC1` soft apricot cards with `#764631` terracotta icon badges (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Use respectful, clean interfaith pictograms, geometric diamond-petal border strips, and authentic community photography — never generic corporate stock art.
- **Warm Bookend Cadence:** Open and close on `#221006` deep espresso; keep interior learning slides calm and airy on `#FAF0E4` warm cream.
- **No Cold Blue/Grey Accents:** Stay strictly within espresso, terracotta, sand, apricot, and cream.

## Checklist

- [ ] Are all palette tokens faithful to **Interfaith Warmth** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Moderate** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
