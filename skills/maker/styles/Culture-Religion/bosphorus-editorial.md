# Bosphorus Editorial

> **Theme:** `Culture-Religion` · **Reference Template:** https://www.canva.com/templates/EAHBW_Dbs4k/

## Visual Identity & Material World

- **Best for:** National heritage showcases, architectural & travel monographs, cultural tourism pitches, and museum exhibition decks.
- **Material lineage:** High-contrast magazine-poster editorial alternating warm off-white, deep jet-black, and powder-blue spreads driven by monumental condensed typography and architectural photography.
- **Signature motifs:** Massive condensed ALL-CAPS display titles layered cleanly with architectural dome/minaret cutouts, stark alternating `#F2F0EB` / `#070707` / `#9CC3DE` spreads, crisp rectangular photo grids, and zero decorative vector clutter.

## Color System (WCAG AA Verified)

- **Canvas:** #F2F0EB (Warm Off-White) alternating with #070707 (Deep Black) and #9CC3DE (Powder Blue)
- **Surfaces:** #FFFFFF (Light Editorial Cards), #141414 (Dark Feature Panels), #9CC3DE (Powder Blue Feature Spreads)
- **Ink / Typography:** #070707 (Jet Black on off-white & powder blue — 17.5:1 / 10.6:1), #F2F0EB (Off-White on black — 17.5:1)
- **Accents:** #9CC3DE (Powder Bosphorus Blue), #C8282B (Flag Crimson Accent), #070707 (Jet Black)
- **Contrast Floor:** `#070707` on `#F2F0EB` (`17.5:1`), `#F2F0EB` on `#070707` (`17.5:1`), `#070707` on `#9CC3DE` (`10.6:1`).

## Typography

- **Display / Slide Headlines:** 'Anton' (400, ultra-heavy condensed ALL-CAPS poster display sans) (Cover `64–88px`, Interior Title `44–54px`, hard floor `44px`).
- **Body & Support Copy:** 'DM Sans' (400/500, crisp grotesque sans + uppercase micro-labels, >= 22px body) (Section Heading `>= 28px`, Body `>= 22px`, Table Header `>= 20px`, Table Cell / Support `>= 18px`, Label / Caption `>= 16px`).

## Layout Rhythm & Safe Zone

- Keep all primary live text and interactive content inside `.main-frame` (`left: 96px; right: 96px; top: 108px; bottom: 96px`, i.e., `y = 108px` to `804px`).
- Keep `chrome=none` by default; never print internal style names, layout IDs, or fake website navigation bars onto slides.
- Alternate visual density and layout prototypes across consecutive slides (cover -> split / data / visual anchor -> structured breakdown -> closing) so no two adjacent slides repeat the same wireframe.

## Image Treatment

- **Photo Density Tier — Heavy (Photo-Led):** Proactively auto-source real, non-watermarked architectural, cultural-landmark, street-scene, and heritage photography locally into `./outputs/html/assets/` across ~75–90% of slides. Frame photos as sharp-edged (`border-radius: 0`) full-bleed spreads, split-screen panels, and tight editorial multi-photo grids (`object-fit: cover`).
- **Logos, Charts & UI Screenshots:** Keep cultural timelines, demographic callouts, and institution marks purely typographic on `#F2F0EB` or `#070707` with zero unnecessary boxes (`object-fit: contain`).
- **Legibility Rule:** Prefer solid style-native surfaces beside photography; whenever text must sit over a photo, place it on an opaque style-native slab or solid high-contrast scrim (`>= 4.5:1` WCAG AA).

## Anti-AI Guardrails

- **Pure Editorial Restraint:** Zero cartoon icons, zero decorative clip-art, zero rounded SaaS cards — let monumental typography and real heritage photography carry every slide.
- **Alternating 3-Ground Cadence:** Alternate `#F2F0EB` off-white, `#070707` black, and `#9CC3DE` powder blue across sections.
- **Contrast Floor:** Maintain `>= 10:1` stark editorial contrast on every slide.

## Checklist

- [ ] Are all palette tokens faithful to **Bosphorus Editorial** with every text pair meeting `>= 4.5:1` WCAG AA contrast?
- [ ] Does every slide obey the `y = 108px–804px` safe zone, `chrome=none` default, and typography hard minimums (`Body >= 22px`)?
- [ ] Are real, non-watermarked local photos (`./assets/...`) included at **Heavy (Photo-Led)** density and framed per `## Image Treatment`?
- [ ] Are consecutive slides using distinct layout prototypes with zero reflexive `1px` grey divider clutter (`SD3`) or generic glassmorphism (`K3`)?
