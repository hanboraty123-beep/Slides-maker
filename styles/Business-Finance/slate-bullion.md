# Slate Bullion

> **Theme:** `Business-Finance` · **Reference Template:** https://www.canva.com/templates/EAHAcheRb-c/

## Visual Identity & Material World

- **Best for:** Private banking briefings, executive financial strategy, capital markets reports, and wealth management decks.
- **Material lineage:** Institutional bond-certificate stationery on pale ice-blue stock with flared olive-brown display serif, cool slate bands, and burnished amber-gold accents.
- **Signature motifs:** Centered institutional cover typography over a cool `#C5D4E2` horizontal band; signature olive-brown double-chevron (`>>`) markers and subtle looped line accents; clean flat financial icons (safe, ledger, bar chart, briefcase).

## Color System (WCAG AA Verified)

- **Canvas:** #DCE7F2 (Pale Ice-Blue / Slate Mist)
- **Surfaces:** #C5D4E2 (Muted Cool Slate horizontal subtitle/callout bands), #FFFFFF (Crisp White data cards), #496A8A (Denim Steel accent blocks)
- **Ink / Typography:** #3F371D (Deep Olive-Brown on ice-blue/slate — 9.1:1), #FFFFFF (on `#3F371D` / `#496A8A` — >= 5.8:1)
- **Accents:** #D87E28 (Warm Amber-Bronze), #F4CC3C (Bullion Gold), #496A8A (Steel Denim), #3F371D (Olive-Brown Ink)
- **Contrast Floor:** `#3F371D` on `#DCE7F2` (`9.1:1`), `#3F371D` on `#C5D4E2` (`7.4:1`), `#FFFFFF` on `#496A8A` (`5.8:1`).

## Typography

- **Display / Slide Headlines:** 'Cinzel' (700/800, tall condensed flared display serif, ALL-CAPS) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (500/700, clean executive sans, >= 22px body) with 'Space Mono' reserved strictly for short subtitle tags (`>= 18px`) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Light (Curated Accent):** Include 1–2 curated, high-quality, non-watermarked architectural banking, urban skyline, or executive boardroom photos locally in `./outputs/html/assets/` even when the user provides none. Frame photos inside clean `border-radius: 16px` containers with a `2px solid #3F371D` border (`object-fit: cover`; `object-position: center 20%` for portraits) and zero blurred shadow.
- **Logos, Charts & UI Screenshots:** Place financial tables, quarterly charts, and company logos inside crisp `#FFFFFF` containers (`border: 1.5px solid #496A8A`, `18px` padding, `object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **No `SD1` Cream/Terracotta Drift:** Keep the cool ice-blue (`#DCE7F2`) + olive-brown (`#3F371D`) + bullion-gold (`#F4CC3C`) institutional palette authentic.
- **No `SD4` Overuse of Monospace:** Use `Space Mono` sparingly for the single cover subtitle band — never stamp tracked ALL-CAPS monospace eyebrows on every slide.
- **No `K3` Glassmorphism:** Keep slate bands and white data cards opaque and flat.

## Checklist

- [ ] Are all palette tokens faithful to **Slate Bullion** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Light (Curated Accent)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
