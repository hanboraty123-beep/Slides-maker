# Artisan Bakery

> **Theme:** `Foods` · **Reference Template:** https://www.canva.com/templates/EAGgGF3aZO4/

## Visual Identity & Material World

- **Best for:** Bakery & café brand pitches, patisserie menus, artisanal food-startup decks, and baking-process workshops.
- **Material lineage:** Butter-cream minimalist bakery deck with layered caramel wavy corner blobs, chocolate-brown display type, wheat-stalk line art, and arched/organic pastry photography.
- **Signature motifs:** Butter-cream `#FBF6E8` ground, layered organic wavy `#9E7555` caramel & `#DFC3A6` biscuit-tan corner blobs, delicate wheat-stalk line art, 5-dot horizontal accents (`• • • • •`), and arched/blob-masked pastry photography.

## Color System (WCAG AA Verified)

- **Canvas:** #FBF6E8 (Warm Butter Cream / Ivory)
- **Surfaces:** #DFC3A6 (Warm Biscuit-Tan Rounded Cards & Pills) and #9E7555 (Caramel Brown Wave Layers)
- **Ink / Typography:** #54290C (Deep Chocolate Brown Display — 11.4:1 on cream), #1F1610 (Espresso Body — 15.8:1 on cream, 10.6:1 on biscuit tan)
- **Accents:** #54290C (Chocolate Brown), #9E7555 (Caramel Wave), #DFC3A6 (Biscuit Tan)
- **Contrast Floor:** `#54290C` on `#FBF6E8` (`11.4:1`), `#1F1610` on `#DFC3A6` (`10.6:1`), `#FBF6E8` on `#54290C` (`11.4:1`).

## Typography

- **Display / Slide Headlines:** 'Fredoka' (700, chunky friendly rounded ALL-CAPS display sans in chocolate brown) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, warm neutral sans inside rounded tan cards, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked bakery photography (flaky croissants, rustic sourdough loaves, flour/eggs/butter spreads, artisan pastries) locally into `./outputs/html/assets/` across ~65–80% of slides. Mask photos inside organic wavy blobs, tall bakery-window arches (`border-radius: 999px 999px 16px 16px`), and stacked circular cutouts (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Place bakery unit economics, ingredient ratios, and café logos inside `#DFC3A6` rounded biscuit-tan containers (`border-radius: 24px`, `20px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Domain-Alive Craft:** Pair warm pastry photography with wheat-stalk line art, wavy caramel dough-like layers, and 5-dot bakery dividers — never cold generic rectangles.
- **Warm Bakery Palette Only:** Keep every ink, wave, and card strictly within cream, biscuit tan, caramel, and espresso.
- **Contrast Floor:** Always set body text on `#DFC3A6` biscuit tan in `#1F1610` espresso ink (`10.6:1`).

## Checklist

- [ ] Are all palette tokens faithful to **Artisan Bakery** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
