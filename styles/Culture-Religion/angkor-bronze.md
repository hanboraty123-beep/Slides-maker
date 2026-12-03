# Angkor Bronze

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHDvpQ9ADE/

## Visual Identity & Material World

- **Best for:** Ancient-civilization history lessons, Southeast Asian heritage talks, archaeological briefings, and museum storytelling.
- **Material lineage:** Sun-drenched ochre-gold historical panorama layered with glowing sun-halos, terracotta temple silhouettes, billowing cream clouds, and roasted bronze-umber narrative cards.
- **Signature motifs:** Textured `#EAB559` ochre-gold sky fading to `#FBEED3` cream sun-halo, stepped Angkor Wat *prang* temple silhouettes in `#9D2816` terracotta, `#6B2C0C` roasted bronze-umber rounded cards, flared inscriptional serif titles, and curling cream clouds.

## Color System (WCAG AA Verified)

- **Canvas:** #EAB559 (Warm Ochre-Gold Sky with `#FBEED3` sun-halo glow)
- **Surfaces:** #592107 / #6B2C0C (Roasted Bronze-Umber Rounded Narrative Cards with `#F5D352` gold trim)
- **Ink / Typography:** #592107 (Deep Bronze Display on gold sky — 7.4:1), #FFF9EB (Warm Ivory Body inside dark bronze cards — 12.6:1)
- **Accents:** #F5D352 (Ceremonial Gold), #9D2816 (Terracotta Temple Silhouette), #2F6A4A (Jade Green)
- **Contrast Floor:** `#592107` on `#EAB559` (`7.4:1`), `#FFF9EB` on `#592107` (`12.6:1`), `#FFF9EB` on `#6B2C0C` (`10.5:1`).

## Typography

- **Display / Slide Headlines:** 'Cinzel' (700, flared inscriptional ALL-CAPS serif with subtle warm depth) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp readable sans in ivory inside bronze cards, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked ancient stone temple, carved bas-relief, or archaeological-heritage photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside arched or beveled `#6B2C0C` bronze borders with `#F5D352` inner gold trim (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Present historical timelines, dynasty comparisons, and recall quizzes inside `#592107` bronze-umber rounded cards (`border: 2px solid #F5D352`, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Always include recognizable temple silhouettes (stepped *prang* towers), glowing sun-halo, billowing cream clouds, and bronze-trimmed narrative panels — never flat beige slides.
- **Contrast Floor:** Place all body text inside opaque `#592107`/`#6B2C0C` dark bronze cards in `#FFF9EB` ivory (`>= 10.5:1`), never light text over the gold sky.
- **No Cold Modern Tech Aesthetics:** Keep every tone earthy ochre, bronze, terracotta, and ceremonial gold.

## Checklist

- [ ] Are all palette tokens faithful to **Angkor Bronze** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
